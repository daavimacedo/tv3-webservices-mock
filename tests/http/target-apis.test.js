import assert from "node:assert/strict";
import test from "node:test";
import { createFixture, registration, queryPath } from "../helpers/http-fixture.js";

const assertHeaders = (result) => {
  assert.equal(result.headers["content-type"], "application/json");
  assert.equal(result.headers["api-version"], "2.0");
  assert.equal(result.headers["access-control-allow-origin"], "*");
};

const assertApiError = (result, code, argument) => {
  assert.equal(result.status, 404);
  assertHeaders(result);
  assert.deepEqual(Object.keys(result.body).sort(), ["description", "error"]);
  assert.equal(result.body.error, code);
  assert.equal(typeof result.body.description, "string");
  if (argument !== undefined) {
    assert.ok(result.body.description.endsWith(argument));
  }
};

test("TC 047_004_001 (partial): initial associated registration and response contract", async (t) => {
  const { send } = await createFixture(t);
  const result = await send("POST", "/tv3/register-target", registration());
  assert.equal(result.status, 200);
  assertHeaders(result);
  assert.equal(typeof result.body.targetId, "string");
  assert.ok(result.body.targetId.length > 0);
  assert.deepEqual(result.body, {
    targetId: result.body.targetId,
    displayName: "Mock target",
    filters: [{ scheme: "st3test" }],
    running: false
  });
  assert.ok(!Object.hasOwn(result.body, "priority"));
  assert.ok(!Object.hasOwn(result.body, "canonicalName"));
  assert.deepEqual((await send("GET", queryPath("st3test://screen/about"))).body.targetApps, [result.body]);
});

test("TC 047_002_001 (partial): replacement by targetId removes old filters and preserves other targets", async (t) => {
  const { send, receiver } = await createFixture(t);
  const first = await send("POST", "/tv3/register-target", registration("old"));
  const firstClient = receiver.getClient();
  receiver.setClient({ ...receiver.getClient(), appId: "other-app" });
  const other = await send("POST", "/tv3/register-target", registration("other"));
  receiver.setClient(firstClient);
  const replacement = await send("POST", "/tv3/register-target", {
    targetId: first.body.targetId,
    filters: [{ scheme: "new" }, { scheme: "second" }]
  });
  assert.equal(replacement.status, 200);
  assert.equal(replacement.body.targetId, first.body.targetId);
  assert.equal(replacement.body.displayName, first.body.displayName);
  assert.deepEqual(replacement.body.filters, [{ scheme: "new" }, { scheme: "second" }]);
  assert.deepEqual((await send("GET", queryPath("old://screen/about"))).body, { targetApps: [] });
  assert.deepEqual((await send("GET", queryPath("new://screen/about"))).body.targetApps, [replacement.body]);
  assert.deepEqual((await send("GET", queryPath("other://screen/about"))).body.targetApps, [other.body]);
});

test("TC 047_013_001-002 (partial): repeated registration keeps identity across service reselection", async (t) => {
  const { send, receiver } = await createFixture(t);
  const first = await send("POST", "/tv3/register-target", registration("old"));
  receiver.selectService("mock-service-b");
  assert.deepEqual((await send("GET", queryPath("old://screen/about"))).body, { targetApps: [] });
  receiver.selectService("mock-service-a");
  const repeated = await send("POST", "/tv3/register-target", registration("new"));
  assert.equal(repeated.body.targetId, first.body.targetId);
  assert.deepEqual((await send("GET", queryPath("old://screen/about"))).body, { targetApps: [] });
  assert.deepEqual((await send("GET", queryPath("new://screen/about"))).body.targetApps, [repeated.body]);
});

test("TC 047_017_002 / 023_001 (partial): distinct clients can share filters and both are listed once", async (t) => {
  const { send, receiver } = await createFixture(t);
  const first = await send("POST", "/tv3/register-target", registration());
  receiver.setClient({ ...receiver.getClient(), appId: "mock-app-b" });
  const second = await send("POST", "/tv3/register-target", {
    ...registration(), filters: [{ scheme: "st3test" }, { scheme: "st3test" }]
  });
  assert.notEqual(first.body.targetId, second.body.targetId);
  const list = await send("GET", queryPath("st3test://screen/about"));
  assert.deepEqual(list.body.targetApps, [first.body, second.body]);
});

test("TC 047_018_001 (partial): literal scheme, host and path select A/B and exclude C/D", async (t) => {
  const { send, receiver } = await createFixture(t);
  const filters = [
    { scheme: "st3tc018" },
    { scheme: "st3tc018", host: "target.example", path: "/item" },
    { scheme: "st3tc018other" },
    { scheme: "st3tc018", host: "other.example" }
  ];
  const targets = [];
  for (const [index, filter] of filters.entries()) {
    receiver.setClient({ ...receiver.getClient(), appId: "target-" + index });
    const result = await send("POST", "/tv3/register-target", {
      displayName: "Target " + index, filters: [filter]
    });
    targets.push(result.body);
  }
  const list = await send("GET", queryPath("st3tc018://target.example/item"));
  assert.equal(list.status, 200);
  assert.deepEqual(list.body.targetApps, targets.slice(0, 2));
  const differentPath = await send("GET", queryPath("st3tc018://target.example/other"));
  assert.deepEqual(differentPath.body.targetApps, [targets[0]]);
});

test("TC 047_019_001 / 020_001 (partial): path targetId restricts the same URL search", async (t) => {
  const { send, receiver } = await createFixture(t);
  const first = await send("POST", "/tv3/register-target", registration());
  receiver.setClient({ ...receiver.getClient(), appId: "mock-app-b" });
  await send("POST", "/tv3/register-target", registration());
  const filtered = await send("GET", queryPath("st3test://screen/about", first.body.targetId));
  assert.deepEqual(filtered.body.targetApps, [first.body]);
  assert.deepEqual((await send("GET", queryPath("incompatible://screen/about", first.body.targetId))).body,
    { targetApps: [] });
  assertApiError(await send("GET", queryPath("st3test://screen/about", "unknown")), 101, "targetId");
});

test("TC 047_025_001-002 (partial): empty registry and incompatible filters return successful empty lists", async (t) => {
  const { send } = await createFixture(t);
  const empty = await send("GET", queryPath("st3test://screen/about"));
  assert.equal(empty.status, 200);
  assertHeaders(empty);
  assert.deepEqual(empty.body, { targetApps: [] });
  await send("POST", "/tv3/register-target", registration("other"));
  const incompatible = await send("GET", queryPath("st3test://screen/about"));
  assert.equal(incompatible.status, 200);
  assert.deepEqual(incompatible.body, { targetApps: [] });
});

test("TC 047_026_001 (partial): service filtering preserves registered identities", async (t) => {
  const { send, receiver, store } = await createFixture(t);
  const first = await send("POST", "/tv3/register-target", registration());
  receiver.setClient({ ...receiver.getClient(), appId: "app-b", serviceId: "mock-service-b" });
  const second = await send("POST", "/tv3/register-target", registration());
  const before = store.snapshot();
  assert.deepEqual((await send("GET", queryPath("st3test://screen/about"))).body.targetApps, [first.body]);
  receiver.selectService("mock-service-b");
  assert.deepEqual((await send("GET", queryPath("st3test://screen/about"))).body.targetApps, [second.body]);
  receiver.selectService(null);
  assert.deepEqual((await send("GET", queryPath("st3test://screen/about"))).body, { targetApps: [] });
  assert.deepEqual(store.snapshot(), before);
});

test("TC 047_003_001 / 006 / 007_001 (partial): invalid requests preserve every stored value", async (t) => {
  const { send, store } = await createFixture(t);
  const registered = await send("POST", "/tv3/register-target", registration());
  const before = store.snapshot();
  const id = registered.body.targetId;
  const invalidRequests = [
    ["malformed JSON", "{", 101, "body"],
    ["array root", "[]", 101, "body"],
    ["null root", "null", 101, "body"],
    ["primitive root", "true", 101, "body"],
    ["absent body", undefined, 101, "body"],
    ["multiple missing arguments", {}, 105, "displayName, filters"],
    ["missing displayName", { filters: [{ scheme: "x" }] }, 105, "displayName"],
    ["missing filters", { displayName: "x" }, 105, "filters"],
    ["missing scheme", { ...registration(), filters: [{ host: "target.example" }] }, 105, "filters[0].scheme"],
    ["invalid filters object", { ...registration(), filters: {} }, 101, "filters"],
    ["invalid empty filters (MVP policy)", { ...registration(), filters: [] }, 101, "filters"],
    ["invalid element", { ...registration(), filters: [null] }, 101, "filters[0]"],
    ["invalid name type", { ...registration(), displayName: 3 }, 101, "displayName"],
    ["invalid identifier type", { ...registration(), targetId: 3 }, 101, "targetId"],
    ["unknown identifier", { ...registration(), targetId: "unknown" }, 101, "targetId"],
    ["invalid scheme type", { ...registration(), filters: [{ scheme: 7 }] }, 101, "filters[0].scheme"],
    ["invalid scheme syntax", { ...registration(), filters: [{ scheme: "bad scheme" }] }, 101, "filters[0].scheme"],
    ["invalid host type", { targetId: id, filters: [{ scheme: "x", host: 1 }] }, 101, "filters[0].host"],
    ["invalid path type", { targetId: id, filters: [{ scheme: "x", path: null }] }, 101, "filters[0].path"],
    ["invalid last filter", { targetId: id, filters: [{ scheme: "new" }, {}] }, 105, "filters[1].scheme"]
  ];
  for (const [name, body, code, argument] of invalidRequests) {
    await t.test(name, async () => {
      assertApiError(await send("POST", "/tv3/register-target", body), code, argument);
      assert.deepEqual(store.snapshot(), before);
    });
  }
});

test("TC 047_021_001 (partial) and query validation do not modify state", async (t) => {
  const { send, store } = await createFixture(t);
  await send("POST", "/tv3/register-target", registration());
  const before = store.snapshot();
  assertApiError(await send("GET", "/tv3/target-apps"), 105, "url");
  assertApiError(await send("GET", "/tv3/target-apps/target-1"), 105, "url");
  assertApiError(await send("GET", "/tv3/target-apps?url="), 101, "url");
  assertApiError(await send("GET", queryPath("not a URL")), 101, "url");
  assertApiError(await send("GET", "/tv3/target-apps?url=a&url=b"), 101, "url");
  assertApiError(await send("GET", "/tv3/target-apps/%ZZ?url=st3test%3A%2F%2Fscreen"), 101, "targetId");
  assert.deepEqual(store.snapshot(), before);
});

test("C.3.7: encoded positional identifiers are decoded once", async (t) => {
  const { send } = await createFixture(t);
  await send("POST", "/tv3/register-target", registration());
  const encoded = await send("GET", "/tv3/target-apps/%74arget-1?url=st3test%3A%2F%2Fscreen");
  assert.equal(encoded.status, 200);
  assert.equal(encoded.body.targetApps.length, 1);
  assertApiError(await send("GET", "/tv3/target-apps/%2574arget-1?url=st3test%3A%2F%2Fscreen"), 101, "targetId");
});

test("MVP policy: preserve literal components and percent-encoded internal path", async (t) => {
  const { send } = await createFixture(t);
  const target = await send("POST", "/tv3/register-target", {
    displayName: "Literal target",
    filters: [{ scheme: "MyTargetApp", host: "Target.example", path: "/item%2Fpart" }]
  });
  assert.deepEqual((await send("GET", queryPath("MyTargetApp://Target.example/item%2Fpart?x=1#part"))).body.targetApps,
    [target.body]);
  assert.deepEqual((await send("GET", queryPath("mytargetapp://target.example/item/part"))).body, { targetApps: [] });
});

test("C.3.6: version headers, compatibility and unsupported versions", async (t) => {
  const { send, store } = await createFixture(t);
  const before = store.snapshot();
  for (const version of ["2.0", "2.50"]) {
    const result = await send("GET", queryPath("x://screen"), undefined, { "Accept-Version": version });
    assert.equal(result.status, 200);
    assertHeaders(result);
  }
  for (const version of ["1.0", "3.0", "invalid", "2", "2.0.1"]) {
    assertApiError(await send("POST", "/tv3/register-target", registration(), { "Accept-Version": version }), 100);
  }
  assert.deepEqual(store.snapshot(), before);
});

test("C.4.1.9: preflight headers and no mutation", async (t) => {
  const { send, store } = await createFixture(t);
  const before = store.snapshot();
  for (const endpoint of ["/tv3/register-target", "/tv3/target-apps", "/tv3/target-apps/any-id"]) {
    const result = await send("OPTIONS", endpoint, undefined, {
      "Origin": "http://localhost:8080",
      "Access-Control-Request-Method": endpoint.includes("register") ? "POST" : "GET",
      "Access-Control-Request-Headers": "Content-Type, Accept-Version"
    });
    assert.equal(result.status, 200);
    assertHeaders(result);
    assert.equal(result.text, "");
    assert.ok(result.headers["access-control-allow-methods"].includes("OPTIONS"));
    for (const header of ["Content-Type", "Authorization", "bind-token", "Accept", "Accept-Version"]) {
      assert.ok(result.headers["access-control-allow-headers"].split(", ").includes(header));
    }
  }
  assert.deepEqual(store.snapshot(), before);
});

test("Unsupported routes/methods remain error 100 without effects", async (t) => {
  const { send, store } = await createFixture(t);
  const before = store.snapshot();
  for (const [method, endpoint] of [
    ["POST", "/tv3/deep-link/target-1"], ["GET", "/tv3/unknown"],
    ["DELETE", "/tv3/target-apps"], ["GET", "/tv3/register-target"]
  ]) {
    assertApiError(await send(method, endpoint, {}), 100);
  }
  assert.deepEqual(store.snapshot(), before);
});

test("Development controls: health is administrative; reset isolates registry and context", async (t) => {
  const { send, store, receiver } = await createFixture(t);
  const health = await send("GET", "/__mock/health");
  assert.equal(health.status, 200);
  assert.deepEqual(health.body, { mode: "mock", status: "ok" });
  assert.equal(health.headers["access-control-allow-origin"], undefined);
  await send("POST", "/tv3/register-target", registration());
  receiver.setClient({ ...receiver.getClient(), appId: "temporary-app" });
  receiver.selectService(null);
  store.reset();
  receiver.reset();
  assert.deepEqual((await send("GET", queryPath("st3test://screen"))).body, { targetApps: [] });
  assert.equal(receiver.getClient().appId, "mock-app-a");
  const fresh = await send("POST", "/tv3/register-target", registration());
  assert.equal(fresh.body.targetId, "target-1");
});

test("Administrative health is disabled outside development", async (t) => {
  const { send } = await createFixture(t, { mode: "production" });
  const result = await send("GET", "/__mock/health");
  assert.equal(result.status, 404);
  assert.equal(result.body.error, 100);
  assert.equal(result.headers["api-version"], undefined);
});

test("Separate server instances do not share registrations or simulated context", async (t) => {
  const first = await createFixture(t);
  const second = await createFixture(t);
  await first.send("POST", "/tv3/register-target", registration());
  first.receiver.selectService(null);
  assert.deepEqual((await second.send("GET", queryPath("st3test://screen"))).body, { targetApps: [] });
  assert.equal(second.receiver.getSelectedServiceId(), "mock-service-a");
});

test("Unknown JSON fields are ignored and internal metadata is never serialized", async (t) => {
  const { send } = await createFixture(t);
  const result = await send("POST", "/tv3/register-target", {
    ...registration(), canonicalName: "ignored", running: true, priority: "foreground",
    serviceId: "untrusted-service", filters: [{ scheme: "st3test", extra: true }]
  });
  assert.equal(result.status, 200);
  assert.deepEqual(Object.keys(result.body).sort(), ["displayName", "filters", "running", "targetId"]);
  assert.deepEqual(result.body.filters, [{ scheme: "st3test" }]);
  assert.equal(result.body.running, false);
  assert.equal((await send("GET", queryPath("st3test://screen"))).body.targetApps.length, 1);
});
