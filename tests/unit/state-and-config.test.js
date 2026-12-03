import assert from "node:assert/strict";
import test from "node:test";
import { createMemoryStore } from "../../src/state/memory-store.js";
import { createReceiverContext } from "../../src/simulation/receiver-context.js";
import { loadConfig } from "../../src/config/environment.js";

test("Storage port: detached reads/writes prevent changes outside the domain", () => {
  const store = createMemoryStore();
  const target = { targetId: "target-1", displayName: "Before" };
  const filters = [{ scheme: "before" }];
  store.saveTarget(target, filters, "client");
  target.displayName = "After";
  filters[0].scheme = "after";
  store.getTarget("target-1").displayName = "Changed read";
  store.getFilters("target-1")[0].scheme = "changed";
  store.listTargets()[0].displayName = "Changed list";
  store.snapshot().targets.length = 0;
  assert.equal(store.getTarget("target-1").displayName, "Before");
  assert.deepEqual(store.getFilters("target-1"), [{ scheme: "before" }]);
  assert.equal(store.getTargetIdForClient("client"), "target-1");
});

test("Configuration: loopback defaults, configurable endpoint and explicit no-service context", () => {
  const config = loadConfig({});
  assert.equal(config.host, "127.0.0.1");
  assert.equal(config.port, 44642);
  const custom = loadConfig({
    MOCK_HOST: "0.0.0.0", MOCK_PORT: "0", MOCK_APP_ID: "app-custom",
    MOCK_SERVICE_ID: "service-custom", MOCK_CURRENT_SERVICE_ID: "", LOG_LEVEL: "silent"
  });
  assert.equal(custom.host, "0.0.0.0");
  assert.equal(custom.port, 0);
  assert.equal(custom.client.appId, "app-custom");
  assert.equal(custom.client.serviceId, "service-custom");
  assert.equal(custom.currentServiceId, null);
});

test("Invalid environment/context cannot silently enable unimplemented client modes", () => {
  for (const port of ["-1", "65536", "1.2", "", "NaN"]) {
    assert.throws(() => loadConfig({ MOCK_PORT: port }));
  }
  assert.throws(() => loadConfig({ MOCK_HOST: "" }));
  assert.throws(() => loadConfig({ LOG_LEVEL: "invalid" }));
  assert.throws(() => createReceiverContext({ client: { type: "stand-alone" } }));
  const context = createReceiverContext();
  assert.throws(() => context.setClient({ type: "non-local" }));
  assert.throws(() => context.selectService(""));
  const client = context.getClient();
  client.appId = "spoofed";
  assert.equal(context.getClient().appId, "mock-app-a");
});
