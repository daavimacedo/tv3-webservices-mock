import assert from "node:assert/strict";
import test from "node:test";
import { transitionExecution } from "../../src/domain/target-execution.js";
import { createMemoryStore } from "../../src/state/memory-store.js";

test("State machine distinguishes impossible state and priority transitions", () => {
  assert.throws(() => transitionExecution({ running: false }, { action: "stop" }), { code: 401 });
  assert.throws(() => transitionExecution({ running: false }, { priority: "background" }), { code: 402 });
  assert.deepEqual(transitionExecution({ running: true, priority: "foreground" }, { action: "stop" }), { running: false });
});

test("Storage port separates metadata, execution, calls and defensive copies", () => {
  const store = createMemoryStore();
  store.saveTarget({ targetId: "id", displayName: "Name", running: true }, [{ scheme: "x" }], "owner");
  assert.equal(Object.hasOwn(store.getTarget("id"), "running"), false);
  const state = { running: true, priority: "background" };
  store.activateTarget("id", state, "x://screen");
  state.priority = "foreground";
  store.getExecution("id").priority = "foreground";
  store.snapshot().pendingDeepLinks.length = 0;
  assert.equal(store.getExecution("id").priority, "background");
  assert.equal(store.takeDeepLink("id"), "x://screen");
  assert.equal(store.takeDeepLink("id"), undefined);
  assert.throws(() => store.activateTarget("missing", { running: true }, "x://wrong"));
  assert.equal(store.peekDeepLink("missing"), undefined);
});

test("Storage session end preserves registrations and removes only volatile execution/calls", () => {
  const store = createMemoryStore();
  store.saveTarget({ targetId: "id", displayName: "Name" }, [{ scheme: "x" }], "owner");
  store.activateTarget("id", { running: true, priority: "foreground" }, "x://screen");
  store.endSession();
  assert.equal(store.getTargetIdForClient("owner"), "id");
  assert.deepEqual(store.getFilters("id"), [{ scheme: "x" }]);
  assert.equal(store.takeDeepLink("id"), undefined);
  assert.deepEqual(store.getExecution("id"), { running: false });
});
