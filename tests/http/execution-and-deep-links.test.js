import assert from "node:assert/strict";
import { once } from "node:events";
import { request } from "node:http";
import test from "node:test";
import { createFixture, registration, queryPath } from "../helpers/http-fixture.js";

const CONTROL_HEADERS = { "X-Mock-Control": "development" };
const URL_VALUE = "st3test://screen/about?value=%2F#section";
const control = (send, type, fields = {}) => send("POST", "/__mock/events", { type, ...fields }, CONTROL_HEADERS);
const operation = (send, body) => send("POST", "/tv3/target-apps", body);
const deepPath = (id) => "/tv3/deep-link/" + encodeURIComponent(id);
const setup = async (t) => {
  const context = await createFixture(t);
  const registered = await context.send("POST", "/tv3/register-target", registration());
  assert.equal(registered.status, 200);
  return { ...context, target: registered.body, id: registered.body.targetId };
};
const assertError = (response, error) => {
  assert.equal(response.status, 404);
  assert.equal(response.body.error, error);
  assert.deepEqual(Object.keys(response.body).sort(), ["description", "error"]);
  assert.equal(response.headers["content-type"], "application/json");
  assert.equal(response.headers["api-version"], "2.0");
  assert.equal(response.headers["access-control-allow-origin"], "*");
};

test("TC 047_027_001 / 028_001 (partial): default start/foreground, stop and list reflect execution", async (t) => {
  const { send, id, target } = await setup(t);
  const started = await operation(send, { targetId: id });
  assert.equal(started.status, 200);
  assert.deepEqual(started.body, { ...target, running: true, priority: "foreground" });
  assert.deepEqual((await send("GET", queryPath(URL_VALUE))).body.targetApps, [started.body]);
  const stopped = await operation(send, { targetId: id, action: "stop" });
  assert.deepEqual(stopped.body, target);
  assert.ok(!Object.hasOwn(stopped.body, "priority"));
  assertError(await send("GET", deepPath(id)), 404);
});

test("TC 047_028_002 (partial): priority-only operations preserve running state", async (t) => {
  const { send, id } = await setup(t);
  const started = await operation(send, { targetId: id, action: "start", priority: "background" });
  assert.equal(started.body.priority, "background");
  for (const priority of ["foreground", "background", "foreground"]) {
    const changed = await operation(send, { targetId: id, priority });
    assert.equal(changed.status, 200);
    assert.equal(changed.body.running, true);
    assert.equal(changed.body.priority, priority);
  }
  const stopped = await operation(send, { targetId: id, action: "stop", priority: "background" });
  assert.equal(stopped.body.running, false);
  assert.equal(stopped.body.priority, undefined);
});

test("TC 047_034_001 / 035_001 (partial): impossible transitions preserve state", async (t) => {
  const { send, id, store } = await setup(t);
  const before = store.snapshot();
  assertError(await operation(send, { targetId: id, action: "stop" }), 401);
  assertError(await operation(send, { targetId: id, priority: "background" }), 402);
  assert.deepEqual(store.snapshot(), before);
  await operation(send, { targetId: id });
  const running = store.snapshot();
  assertError(await operation(send, { targetId: id, action: "start" }), 401);
  assert.deepEqual(store.snapshot(), running);
});

test("TC 047_029 / 031 (partial): invalid/missing operation values cannot change execution or deep links", async (t) => {
  const { send, id, store } = await setup(t);
  await operation(send, { url: URL_VALUE });
  const before = store.snapshot();
  for (const [name, body, code] of [
    ["invalid action", { targetId: id, action: "pause" }, 101],
    ["invalid priority", { targetId: id, priority: "top" }, 101],
    ["invalid URL", { url: "not a URL" }, 101],
    ["URL type", { url: null }, 101],
    ["identifier type", { targetId: 7 }, 101],
    ["unknown identifier", { targetId: "unknown", action: "start" }, 101],
    ["malformed JSON", "{", 101],
    ["non-object JSON", "[]", 101],
    ["null body", "null", 101],
    ["missing URL", {}, 105],
    ["missing targetId", { action: "start" }, 105],
    ["missing targetId for priority", { priority: "background" }, 105],
    ["mixed forms (mock validation)", { url: URL_VALUE, targetId: id }, 101]
  ]) {
    await t.test(name, async () => {
      assertError(await operation(send, body), code);
      assert.deepEqual(store.snapshot(), before);
    });
  }
});

test("TC 047_036_001 / 040_001 / 041_001 (partial): no compatible target and inactive services", async (t) => {
  const { send, id, receiver, store } = await setup(t);
  const before = store.snapshot();
  assertError(await operation(send, { url: "other://screen/about" }), 403);
  receiver.selectService("other-service");
  assertError(await operation(send, { url: URL_VALUE }), 403);
  assertError(await operation(send, { targetId: id }), 305);
  receiver.selectService(null);
  assertError(await operation(send, { targetId: id, action: "stop" }), 305);
  assert.deepEqual(store.snapshot(), before);
});

test("TC 047_048_001 (partial): URL activation, exact recovery, one-shot consumption", async (t) => {
  const { send, id } = await setup(t);
  const activated = await operation(send, { url: URL_VALUE });
  assert.equal(activated.status, 200);
  assert.equal(activated.body.running, true);
  assert.equal(activated.body.priority, "foreground");
  const first = await send("GET", deepPath(id));
  assert.equal(first.status, 200);
  assert.deepEqual(first.body, { url: URL_VALUE });
  assertError(await send("GET", deepPath(id)), 404);
});

test("A new URL activation replaces the last pending URL even when the application is running", async (t) => {
  const { send, id } = await setup(t);
  await operation(send, { url: URL_VALUE });
  const lastUrl = "st3test://screen/new?x=2";
  assert.equal((await operation(send, { url: lastUrl })).status, 200);
  assert.deepEqual((await send("GET", deepPath(id))).body, { url: lastUrl });
  assertError(await send("GET", deepPath(id)), 404);
});

test("TC 047_042_001 / 046_001 (partial): unknown targets, missing IDs and absent pending calls", async (t) => {
  const { send, id, store } = await setup(t);
  const before = store.snapshot();
  assertError(await send("GET", deepPath("unknown")), 101);
  assertError(await send("GET", "/tv3/deep-link/%ZZ"), 101);
  assertError(await send("GET", "/tv3/deep-link"), 105);
  assertError(await send("GET", deepPath(id)), 404);
  assert.deepEqual(store.snapshot(), before);
});

test("TC 047_044_001-002 (partial): wrong runtime and wrong owner cannot consume pending URLs", async (t) => {
  const { send, id, receiver, store } = await setup(t);
  const owner = receiver.getClient();
  await operation(send, { url: URL_VALUE });
  const before = store.snapshot();
  receiver.setClient({ ...owner, appId: "ncl-observer", runtime: "ncl" });
  assertError(await send("GET", deepPath(id)), 106);
  receiver.setClient({ ...owner, appId: "other-html5" });
  assertError(await send("GET", deepPath(id)), 106);
  assert.deepEqual(store.snapshot(), before);
  receiver.setClient(owner);
  assert.deepEqual((await send("GET", deepPath(id))).body, { url: URL_VALUE });
  receiver.setClient({ ...owner, appId: "ncl-target", runtime: "ncl" });
  const ncl = await send("POST", "/tv3/register-target", registration("ncl047"));
  await operation(send, { url: "ncl047://screen/about" });
  receiver.setClient(owner);
  assertError(await send("GET", deepPath(ncl.body.targetId)), 106);
  receiver.setClient({ ...owner, appId: "ncl-target", runtime: "ncl" });
  assert.equal((await send("GET", deepPath(ncl.body.targetId))).status, 200);
});

test("Concurrent HTTP queries have exactly one successful consumer", async (t) => {
  const { send, id } = await setup(t);
  await operation(send, { url: URL_VALUE });
  const results = await Promise.all(Array.from({ length: 24 }, () => send("GET", deepPath(id))));
  assert.equal(results.filter((item) => item.status === 200).length, 1);
  assert.deepEqual(results.find((item) => item.status === 200).body, { url: URL_VALUE });
  for (const result of results.filter((item) => item.status !== 200)) {
    assertError(result, 404);
  }
});

test("Failed version/identifier queries preserve the pending URL", async (t) => {
  const { send, id, store } = await setup(t);
  await operation(send, { url: URL_VALUE });
  const before = store.snapshot();
  assertError(await send("GET", deepPath(id), undefined, { "Accept-Version": "3.0" }), 100);
  assertError(await send("GET", deepPath("missing")), 101);
  assert.deepEqual(store.snapshot(), before);
  assert.deepEqual((await send("GET", deepPath(id))).body, { url: URL_VALUE });
});

test("TC 047_030_001 / 033_001 and NA 004 (partial): explicit simulated conditions produce 102/200/400", async (t) => {
  const { send, id, store } = await setup(t);
  for (const [conditions, code] of [
    [{ confirmation: "denied", resourcesAvailable: true, requiresNetwork: false }, 102],
    [{ confirmation: "granted", resourcesAvailable: false, requiresNetwork: false }, 200],
    [{ resourcesAvailable: true, requiresNetwork: true, networkAvailable: false }, 400]
  ]) {
    assert.equal((await control(send, "set-execution-conditions", { targetId: id, conditions })).status, 200);
    const before = store.snapshot();
    assertError(await operation(send, { url: URL_VALUE }), code);
    assert.deepEqual(store.snapshot(), before);
  }
  await control(send, "set-execution-conditions", { targetId: id, conditions: { networkAvailable: true } });
  assert.equal((await operation(send, { url: URL_VALUE })).status, 200);
  assert.deepEqual((await send("GET", deepPath(id))).body, { url: URL_VALUE });
});

test("Multiple matching targets require an explicit administrative choice and never pick by order", async (t) => {
  const { send, id, receiver, store } = await setup(t);
  receiver.setClient({ ...receiver.getClient(), appId: "second" });
  const second = await send("POST", "/tv3/register-target", registration());
  const before = store.snapshot();
  assertError(await operation(send, { url: URL_VALUE }), 200);
  assert.deepEqual(store.snapshot(), before);
  const choice = await control(send, "select-url-target", { url: URL_VALUE, targetId: second.body.targetId });
  assert.equal(choice.status, 200);
  const result = await operation(send, { url: URL_VALUE });
  assert.equal(result.body.targetId, second.body.targetId);
  assert.deepEqual(store.getExecution(id), { running: false });
  assert.equal(store.peekDeepLink(id), undefined);
  assert.deepEqual((await send("GET", deepPath(second.body.targetId))).body, { url: URL_VALUE });
});

test("Registration updates preserve execution, pending URL and unrelated applications", async (t) => {
  const { send, id, receiver, store } = await setup(t);
  const owner = receiver.getClient();
  await operation(send, { url: URL_VALUE });
  receiver.setClient({ ...owner, appId: "unrelated" });
  const other = await send("POST", "/tv3/register-target", registration("other047"));
  await operation(send, { url: "other047://screen/about" });
  const otherState = store.getExecution(other.body.targetId);
  const otherPending = store.peekDeepLink(other.body.targetId);
  receiver.setClient(owner);
  const updated = await send("POST", "/tv3/register-target", { targetId: id, filters: [{ scheme: "replaced047" }] });
  assert.equal(updated.body.running, true);
  assert.equal(updated.body.priority, "foreground");
  assert.deepEqual((await send("GET", deepPath(id))).body, { url: URL_VALUE });
  assert.deepEqual(store.getExecution(other.body.targetId), otherState);
  assert.equal(store.peekDeepLink(other.body.targetId), otherPending);
  assert.equal(store.getTarget(other.body.targetId).displayName, other.body.displayName);
});

test("TC 047_010_001 (partial): removal cleans execution/deep links and preserves unrelated state", async (t) => {
  const { send, id, receiver, store } = await setup(t);
  const owner = receiver.getClient();
  await operation(send, { url: URL_VALUE });
  receiver.setClient({ ...owner, appId: "main-observer" });
  const other = await send("POST", "/tv3/register-target", registration("other047"));
  await operation(send, { url: "other047://screen/about" });
  assert.equal((await control(send, "remove-application", { appId: owner.appId, serviceId: owner.serviceId })).status, 200);
  assert.equal(store.getTarget(id), undefined);
  assert.equal(store.peekDeepLink(id), undefined);
  assert.deepEqual(store.getFilters(id), []);
  assert.equal(store.snapshot().execution.some(([targetId]) => targetId === id), false);
  assertError(await send("GET", deepPath(id)), 101);
  assert.equal(store.getExecution(other.body.targetId).running, true);
  assert.deepEqual((await send("GET", deepPath(other.body.targetId))).body, { url: "other047://screen/about" });
});

test("TC 047_049_001 (partial): end-session clears volatile calls without deleting target identities or filters", async (t) => {
  const { send, id, receiver, store } = await setup(t);
  await operation(send, { url: URL_VALUE });
  const target = store.getTarget(id);
  const filters = store.getFilters(id);
  const context = receiver.snapshot();
  assert.equal((await control(send, "end-session")).status, 200);
  assert.deepEqual(store.getTarget(id), target);
  assert.deepEqual(store.getFilters(id), filters);
  assert.deepEqual(receiver.snapshot(), context);
  assert.deepEqual(store.getExecution(id), { running: false });
  assertError(await send("GET", deepPath(id)), 404);
  assert.equal((await send("POST", "/tv3/register-target", registration())).body.targetId, id);
  await operation(send, { url: URL_VALUE });
  assert.equal((await send("GET", deepPath(id))).status, 200);
});

test("Service deselection/reselection does not discard pending URLs or execution state", async (t) => {
  const { send, id, receiver, store } = await setup(t);
  await operation(send, { url: URL_VALUE });
  const before = store.snapshot();
  await control(send, "deselect-service");
  assert.deepEqual((await send("GET", queryPath(URL_VALUE))).body, { targetApps: [] });
  await control(send, "select-service", { serviceId: receiver.getClient().serviceId });
  assert.deepEqual(store.snapshot(), before);
  assert.deepEqual((await send("GET", deepPath(id))).body, { url: URL_VALUE });
});

test("Administrative execution states cannot create a fake deep-link activation; invalid controls preserve state", async (t) => {
  const { send, id, store } = await setup(t);
  assert.equal((await control(send, "set-execution-state", { targetId: id, running: true, priority: "background" })).status, 200);
  assertError(await send("GET", deepPath(id)), 404);
  const before = store.snapshot();
  for (const [type, fields] of [
    ["set-execution-state", { targetId: id, running: true }],
    ["set-execution-state", { targetId: id, running: false, priority: "foreground" }],
    ["set-execution-conditions", { targetId: id, conditions: { error: 102 } }],
    ["set-execution-conditions", { targetId: id, conditions: { resourcesAvailable: "false" } }],
    ["select-url-target", { targetId: id, url: "other://screen" }]
  ]) {
    assert.equal((await control(send, type, fields)).status, 400);
    assert.deepEqual(store.snapshot(), before);
  }
});

test("Preflight on both new APIs never starts or consumes an application", async (t) => {
  const { send, id, store } = await setup(t);
  await operation(send, { url: URL_VALUE });
  const before = store.snapshot();
  for (const route of ["/tv3/target-apps", deepPath(id)]) {
    const preflight = await send("OPTIONS", route);
    assert.equal(preflight.status, 200);
    assert.equal(preflight.headers["api-version"], "2.0");
    assert.ok(preflight.headers["access-control-allow-methods"].includes("GET"));
  }
  assert.deepEqual(store.snapshot(), before);
});

test("In-flight execution cannot restore a pending activation after session end", async (t) => {
  const { send, port, server, store } = await setup(t);
  const payload = JSON.stringify({ url: URL_VALUE });
  let outgoing;
  const pending = new Promise((resolve, reject) => {
    outgoing = request({ host: "127.0.0.1", port, method: "POST", path: "/tv3/target-apps",
      headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(payload) }
    }, (incoming) => {
      let body = "";
      incoming.on("data", (chunk) => { body += chunk; });
      incoming.on("end", () => resolve({ status: incoming.statusCode, body: JSON.parse(body), headers: incoming.headers }));
    });
    outgoing.on("error", reject);
  });
  const received = once(server, "request");
  outgoing.write(payload.slice(0, 1));
  await received;
  await control(send, "end-session");
  outgoing.end(payload.slice(1));
  assertError(await pending, 200);
  assert.deepEqual(store.snapshot().pendingDeepLinks, []);
  assert.deepEqual(store.snapshot().execution, []);
});

test("Reset and independent instances isolate execution, pending calls and scenario policies", async (t) => {
  const first = await setup(t);
  const second = await setup(t);
  await operation(first.send, { url: URL_VALUE });
  await control(first.send, "set-execution-conditions", { targetId: first.id, conditions: { confirmation: "denied" } });
  const secondBefore = second.store.snapshot();
  assertError(await second.send("GET", deepPath(second.id)), 404);
  const reset = await first.send("POST", "/__mock/reset", {}, CONTROL_HEADERS);
  assert.equal(reset.status, 200);
  const snapshot = first.store.snapshot();
  for (const field of ["targets", "filters", "execution", "pendingDeepLinks", "conditions", "urlSelections"]) {
    assert.deepEqual(snapshot[field], []);
  }
  assert.deepEqual(second.store.snapshot(), secondBefore);
});
