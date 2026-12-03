import assert from "node:assert/strict";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { request } from "node:http";
import test from "node:test";
import { getClientKey } from "../../src/state/store.js";
import { createFixture, queryPath, registration } from "../helpers/http-fixture.js";

const CONTROL_HEADERS = { "X-Mock-Control": "development" };
const URL_VALUE = "https://target.example/deep-link-test";
const fixtureSource = JSON.parse(await readFile(new URL("../../fixtures/scenarios/two-services.json", import.meta.url), "utf8"));
const fixture = () => structuredClone(fixtureSource);
const control = (send, endpoint, body) => send("POST", "/__mock/" + endpoint, body, CONTROL_HEADERS);
const select = (send, serviceId) => control(send, "events", { type: "select-service", serviceId });
const client = (send, appId, serviceId = "service-a") => control(send, "client", { appId, serviceId });
const assertAdministrative = (result, status = 200) => {
  assert.equal(result.status, status);
  assert.equal(result.body.mode, "mock");
  assert.equal(result.headers["api-version"], undefined);
  assert.equal(result.headers["access-control-allow-origin"], undefined);
  assert.equal(result.headers["content-type"], "application/json");
};

test("TC ST3_C_TC_047_001_001 (partial): BALD registers targets before any application execution", async (t) => {
  const { send, receiver } = await createFixture(t);
  const active = receiver.getClient();
  const loaded = await control(send, "fixtures", fixture());
  assertAdministrative(loaded);
  assert.equal(loaded.body.registrations.length, 2);
  assert.ok(loaded.body.registrations.every((target) => target.running === false && !target.retained));
  assert.deepEqual(receiver.getClient(), active);
  assert.equal(receiver.getSelectedServiceId(), "mock-service-a");
  await select(send, "service-a");
  const result = await send("GET", queryPath(URL_VALUE));
  assert.equal(result.status, 200);
  assert.deepEqual(result.body.targetApps, [{
    targetId: loaded.body.registrations[0].targetId,
    displayName: "Target A",
    filters: fixture().services[0].applications[1].targetApplication.filters,
    running: false
  }]);
  const state = await send("GET", "/__mock/state");
  assertAdministrative(state);
  assert.equal(state.body.receiver.applications.find((app) => app.appId === "urn:mock:main-a").controlCode, "AUTOSTART");
  assert.ok(state.body.targetApps.every((target) => target.running === false && !Object.hasOwn(target, "priority")));
  assert.equal((await send("OPTIONS", "/tv3/target-apps")).status, 200);
});

test("Platform identities do not depend on displayName, and fixtures are additive", async (t) => {
  const { send } = await createFixture(t);
  const data = fixture();
  data.services[0].applications.push({
    ...structuredClone(data.services[0].applications[1]), appId: "urn:mock:another-a"
  });
  data.services[1].applications[0].targetApplication.displayName = "Target A";
  const loaded = await control(send, "fixtures", data);
  assertAdministrative(loaded);
  const ids = loaded.body.registrations.map((entry) => entry.targetId);
  assert.equal(new Set(ids).size, 3);
  await select(send, "service-a");
  assert.equal((await send("GET", queryPath(URL_VALUE))).body.targetApps.length, 2);
  const more = { services: [{ serviceId: "empty-service", applications: [] }] };
  assertAdministrative(await control(send, "fixtures", more));
  assert.equal((await send("GET", queryPath(URL_VALUE))).body.targetApps.length, 2);
});

test("BALD then API and API then BALD share one targetId; reload does not overwrite API changes", async (t) => {
  const { send, store } = await createFixture(t);
  const loaded = await control(send, "fixtures", fixture());
  const id = loaded.body.registrations[0].targetId;
  await client(send, "urn:mock:target-a");
  const changed = await send("POST", "/tv3/register-target", {
    displayName: "Renamed by API", filters: [{ scheme: "api047" }]
  });
  assert.equal(changed.body.targetId, id);
  assert.equal(store.listTargets().length, 2);
  const before = store.snapshot();
  const reloaded = await control(send, "fixtures", fixture());
  assertAdministrative(reloaded);
  assert.ok(reloaded.body.registrations.every((entry) => entry.retained));
  assert.deepEqual(store.snapshot(), before);
  assert.equal(reloaded.body.registrations[0].displayName, "Renamed by API");
  await control(send, "reset", {});
  const withoutTargets = fixture();
  for (const service of withoutTargets.services) {
    for (const app of service.applications) {
      delete app.targetApplication;
    }
  }
  await control(send, "fixtures", withoutTargets);
  await client(send, "urn:mock:target-a");
  const apiFirst = await send("POST", "/tv3/register-target", registration("api047"));
  const baldAfter = await control(send, "fixtures", fixture());
  assert.equal(baldAfter.body.registrations[0].targetId, apiFirst.body.targetId);
  assert.equal(baldAfter.body.registrations[0].retained, true);
  assert.deepEqual(baldAfter.body.registrations[0].filters, [{ scheme: "api047" }]);
  assert.equal(store.listTargets().length, 2);
});

test("TC ST3_C_TC_047_013_002 / 026_001 (partial): API registrations survive service events", async (t) => {
  const { send, store } = await createFixture(t);
  const data = fixture();
  for (const service of data.services) {
    for (const app of service.applications) {
      delete app.targetApplication;
    }
  }
  await control(send, "fixtures", data);
  await client(send, "urn:mock:target-a");
  const first = await send("POST", "/tv3/register-target", registration("shared047"));
  await client(send, "urn:mock:target-b", "service-b");
  const second = await send("POST", "/tv3/register-target", registration("shared047"));
  const before = store.snapshot();
  await select(send, "service-a");
  assert.deepEqual((await send("GET", queryPath("shared047://screen/about"))).body.targetApps, [first.body]);
  const hidden = await send("GET", queryPath("shared047://screen/about", second.body.targetId));
  assert.deepEqual(hidden.body, { targetApps: [] });
  assertAdministrative(await control(send, "events", { type: "deselect-service" }));
  assert.deepEqual((await send("GET", queryPath("shared047://screen/about"))).body, { targetApps: [] });
  await select(send, "service-b");
  assert.deepEqual((await send("GET", queryPath("shared047://screen/about"))).body.targetApps, [second.body]);
  await select(send, "service-a");
  assert.deepEqual(store.snapshot(), before);
  await client(send, "urn:mock:target-a");
  const repeated = await send("POST", "/tv3/register-target", registration("shared047"));
  assert.deepEqual(repeated.body, first.body);
  assert.deepEqual(store.snapshot(), before);
});

test("TC ST3_C_TC_047_010_001 (partial): private-base removal deletes target, filters and index only", async (t) => {
  const { send, receiver, store } = await createFixture(t);
  const loaded = await control(send, "fixtures", fixture());
  const firstId = loaded.body.registrations[0].targetId;
  const otherId = loaded.body.registrations[1].targetId;
  const otherTarget = store.getTarget(otherId);
  const otherFilters = store.getFilters(otherId);
  const active = receiver.getClient();
  await select(send, "service-a");
  const removal = await control(send, "events", {
    type: "remove-application", serviceId: "service-a", appId: "urn:mock:target-a"
  });
  assertAdministrative(removal);
  assert.equal(removal.body.targetId, firstId);
  assert.equal(store.getTarget(firstId), undefined);
  assert.deepEqual(store.getFilters(firstId), []);
  assert.equal(store.getTargetIdForClient(getClientKey({ serviceId: "service-a", appId: "urn:mock:target-a" })), undefined);
  assert.equal(receiver.getApplication({ serviceId: "service-a", appId: "urn:mock:target-a" }), undefined);
  assert.deepEqual(receiver.getClient(), active);
  assert.equal(receiver.getSelectedServiceId(), "service-a");
  assert.deepEqual((await send("GET", queryPath(URL_VALUE))).body, { targetApps: [] });
  assert.equal((await send("GET", queryPath(URL_VALUE, firstId))).body.error, 101);
  assert.deepEqual(store.getTarget(otherId), otherTarget);
  assert.deepEqual(store.getFilters(otherId), otherFilters);
  await select(send, "service-b");
  assert.equal((await send("GET", queryPath(URL_VALUE))).body.targetApps[0].targetId, otherId);
});

test("Removing the active runtime cannot silently recreate it through POST registration", async (t) => {
  const { send, receiver, store } = await createFixture(t);
  await control(send, "fixtures", fixture());
  await client(send, "urn:mock:target-a");
  await control(send, "events", { type: "remove-application", serviceId: "service-a", appId: "urn:mock:target-a" });
  assert.equal(receiver.getClient(), null);
  const before = store.snapshot();
  const result = await send("POST", "/tv3/register-target", registration());
  assert.equal(result.status, 404);
  assert.equal(result.body.error, 106);
  assert.deepEqual(store.snapshot(), before);
  assertAdministrative(await client(send, "urn:mock:main-a"));
  assert.equal(receiver.getClient().appId, "urn:mock:main-a");
});

test("Removing a non-target application preserves all target registrations", async (t) => {
  const { send, store } = await createFixture(t);
  await control(send, "fixtures", fixture());
  const before = store.snapshot();
  const result = await control(send, "events", { type: "remove-application", serviceId: "service-a", appId: "urn:mock:main-a" });
  assertAdministrative(result);
  assert.equal(result.body.targetId, null);
  assert.deepEqual(store.snapshot(), before);
});

test("Reintroduction after removal creates a clean registration and keeps unrelated targetIds", async (t) => {
  const { send } = await createFixture(t);
  const first = await control(send, "fixtures", fixture());
  await control(send, "events", { type: "remove-application", serviceId: "service-a", appId: "urn:mock:target-a" });
  const second = await control(send, "fixtures", fixture());
  assert.notEqual(second.body.registrations[0].targetId, first.body.registrations[0].targetId);
  assert.equal(second.body.registrations[1].targetId, first.body.registrations[1].targetId);
  assert.equal(second.body.registrations[0].retained, false);
});

test("Invalid fixtures are rejected before any catalog or target mutation", async (t) => {
  const { send, store, receiver } = await createFixture(t);
  await send("POST", "/tv3/register-target", registration());
  const targetBefore = store.snapshot();
  const receiverBefore = receiver.snapshot();
  const invalidFixtures = [
    ["missing services", {}],
    ["empty services", { services: [] }],
    ["service not an object", { services: [null] }],
    ["missing applications", { services: [{ serviceId: "x" }] }],
    ["duplicate services", { services: [fixture().services[0], fixture().services[0]] }],
    ["duplicate app", { services: [{ serviceId: "x", applications: [fixture().services[1].applications[0], fixture().services[1].applications[0]] }] }]
  ];
  for (const [name, modify] of [
    ["missing scheme", (app) => { app.targetApplication.filters = [{}]; }],
    ["missing name", (app) => { delete app.targetApplication.displayName; }],
    ["invalid filters", (app) => { app.targetApplication.filters = null; }],
    ["invalid target object", (app) => { app.targetApplication = []; }],
    ["missing appId", (app) => { delete app.appId; }],
    ["invalid runtime", (app) => { app.runtime = "native"; }],
    ["missing controlCode", (app) => { delete app.controlCode; }],
    ["unimplemented controlCode", (app) => { app.controlCode = "KILL"; }]
  ]) {
    const data = fixture();
    modify(data.services[1].applications[0]);
    invalidFixtures.push([name, data]);
  }
  for (const [name, body] of invalidFixtures) {
    await t.test(name, async () => {
      const response = await control(send, "fixtures", body);
      assertAdministrative(response, 400);
      assert.equal(response.body.error, "invalid-control");
      assert.deepEqual(store.snapshot(), targetBefore);
      assert.deepEqual(receiver.snapshot(), receiverBefore);
    });
  }
});

test("Conflicting runtime identities reject the entire fixture merge", async (t) => {
  const { send, store, receiver } = await createFixture(t);
  await control(send, "fixtures", fixture());
  const targetBefore = store.snapshot();
  const receiverBefore = receiver.snapshot();
  const data = fixture();
  data.services[0].applications[0].appId = "new-application-must-not-be-added";
  data.services[1].applications[0].runtime = "html5";
  const result = await control(send, "fixtures", data);
  assertAdministrative(result, 409);
  assert.deepEqual(store.snapshot(), targetBefore);
  assert.deepEqual(receiver.snapshot(), receiverBefore);
});

test("Invalid events, unknown identities and malformed administrative JSON preserve state", async (t) => {
  const { send, store, receiver } = await createFixture(t);
  await control(send, "fixtures", fixture());
  const targetBefore = store.snapshot();
  const receiverBefore = receiver.snapshot();
  for (const [endpoint, body, status] of [
    ["events", {}, 400],
    ["events", { type: "execute-application" }, 400],
    ["events", { type: "select-service" }, 400],
    ["events", { type: "select-service", serviceId: "unknown" }, 404],
    ["events", { type: "remove-application", serviceId: "service-a" }, 400],
    ["events", { type: "remove-application", serviceId: "service-a", appId: "unknown" }, 404],
    ["client", { serviceId: "service-a", appId: "unknown" }, 404],
    ["client", { serviceId: "service-a" }, 400],
    ["fixtures", "{", 400],
    ["reset", "[]", 400]
  ]) {
    assertAdministrative(await control(send, endpoint, body), status);
    assert.deepEqual(store.snapshot(), targetBefore);
    assert.deepEqual(receiver.snapshot(), receiverBefore);
  }
});

test("Administrative controls require local intent headers, reject Origin and do not emit normative headers", async (t) => {
  const { send, store, receiver } = await createFixture(t);
  const before = receiver.snapshot();
  const targetBefore = store.snapshot();
  assertAdministrative(await send("POST", "/__mock/fixtures", fixture()), 403);
  assertAdministrative(await send("POST", "/__mock/reset", {}, { ...CONTROL_HEADERS, "Origin": "https://untrusted.example" }), 403);
  assertAdministrative(await send("GET", "/__mock/state", undefined, { "Origin": "null" }), 403);
  assertAdministrative(await send("POST", "/__mock/reset", {}, { ...CONTROL_HEADERS, "Host": "untrusted.example" }), 403);
  assertAdministrative(await send("POST", "/__mock/reset", {}, { ...CONTROL_HEADERS, "Content-Type": "text/plain" }), 415);
  assertAdministrative(await send("OPTIONS", "/__mock/fixtures"), 404);
  assertAdministrative(await send("GET", "/__mock/missing"), 404);
  assert.deepEqual(receiver.snapshot(), before);
  assert.deepEqual(store.snapshot(), targetBefore);
});

test("Administrative fixture size is bounded without leaving partial state", async (t) => {
  const { send, store, receiver } = await createFixture(t);
  const before = receiver.snapshot();
  const targetBefore = store.snapshot();
  const oversized = JSON.stringify({ padding: "x".repeat(1048576) });
  assertAdministrative(await control(send, "fixtures", oversized), 400);
  assert.deepEqual(receiver.snapshot(), before);
  assert.deepEqual(store.snapshot(), targetBefore);
});

test("All new administrative controls are disabled outside development", async (t) => {
  const { send, store, receiver } = await createFixture(t, { mode: "production" });
  const before = receiver.snapshot();
  for (const endpoint of ["fixtures", "events", "client", "reset"]) {
    assert.equal((await control(send, endpoint, fixture())).status, 404);
  }
  assert.equal((await send("GET", "/__mock/state")).status, 404);
  assert.deepEqual(receiver.snapshot(), before);
  assert.deepEqual(store.listTargets(), []);
  assert.equal((await send("POST", "/tv3/register-target", registration())).status, 200);
});

test("Scenario reset restores initial receiver and registry while other instances stay untouched", async (t) => {
  const first = await createFixture(t);
  const second = await createFixture(t);
  const initialReceiver = first.receiver.snapshot();
  await control(first.send, "fixtures", fixture());
  await control(second.send, "fixtures", fixture());
  const otherStore = second.store.snapshot();
  const otherReceiver = second.receiver.snapshot();
  await select(first.send, "service-b");
  await client(first.send, "urn:mock:target-b", "service-b");
  assertAdministrative(await control(first.send, "reset", {}));
  assert.deepEqual(first.receiver.snapshot(), initialReceiver);
  assert.deepEqual(first.store.listTargets(), []);
  assert.deepEqual(second.store.snapshot(), otherStore);
  assert.deepEqual(second.receiver.snapshot(), otherReceiver);
  const reloaded = await control(first.send, "fixtures", fixture());
  assert.equal(reloaded.body.registrations[0].targetId, "target-1");
  assert.ok(reloaded.body.registrations.every((target) => !target.retained && target.running === false));
});

test("An in-flight registration stays bound to the original simulated client", async (t) => {
  const { send, port, server } = await createFixture(t);
  await control(send, "fixtures", fixture());
  await client(send, "urn:mock:target-a");
  const payload = JSON.stringify(registration("inflight047"));
  let outgoing;
  const pending = new Promise((resolve, reject) => {
    outgoing = request({
      host: "127.0.0.1", port, method: "POST", path: "/tv3/register-target",
      headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(payload) }
    }, (incoming) => {
      let text = "";
      incoming.on("data", (chunk) => { text += chunk; });
      incoming.on("end", () => resolve({ status: incoming.statusCode, body: JSON.parse(text) }));
    });
    outgoing.on("error", reject);
  });
  const received = once(server, "request");
  outgoing.write(payload.slice(0, 1));
  await received;
  await client(send, "urn:mock:target-b", "service-b");
  outgoing.end(payload.slice(1));
  assert.equal((await pending).status, 200);
  await select(send, "service-a");
  const listed = await send("GET", queryPath("inflight047://screen/about"));
  assert.equal(listed.body.targetApps.length, 1);
  await select(send, "service-b");
  assert.deepEqual((await send("GET", queryPath("inflight047://screen/about"))).body, { targetApps: [] });
});

test("Reset invalidates an in-flight request instead of repopulating a cleaned scenario", async (t) => {
  const { send, port, store, server } = await createFixture(t);
  const payload = JSON.stringify(registration());
  let outgoing;
  const pending = new Promise((resolve, reject) => {
    outgoing = request({
      host: "127.0.0.1", port, method: "POST", path: "/tv3/register-target",
      headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(payload) }
    }, (incoming) => {
      let text = "";
      incoming.on("data", (chunk) => { text += chunk; });
      incoming.on("end", () => resolve(JSON.parse(text)));
    });
    outgoing.on("error", reject);
  });
  const received = once(server, "request");
  outgoing.write(payload.slice(0, 1));
  await received;
  await control(send, "reset", {});
  outgoing.end(payload.slice(1));
  assert.equal((await pending).error, 106);
  assert.deepEqual(store.listTargets(), []);
});
