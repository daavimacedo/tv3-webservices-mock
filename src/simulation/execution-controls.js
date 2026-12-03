import { matchesFilter, parseFilterUrl } from "../domain/url-matcher.js";
import { invalidControl, SimulationError } from "./simulation-error.js";
import { requireString } from "../validation/bald-fixture.js";

const getTarget = (store, id) => {
  requireString(id, "targetId");
  const target = store.getTarget(id);
  if (!target) {
    throw new SimulationError(404, "unknown-target", "Target is not registered");
  }
  return target;
};

export const dispatchExecutionControl = (store, event) => {
  switch (event.type) {
    case "end-session":
      store.endSession();
      return { sessionEnded: true };
    case "set-execution-state": {
      getTarget(store, event.targetId);
      if (typeof event.running !== "boolean" || (event.running
          && !["foreground", "background"].includes(event.priority))
          || (!event.running && Object.hasOwn(event, "priority"))) {
        throw invalidControl("State requires running boolean and priority only when running");
      }
      const state = event.running ? { running: true, priority: event.priority } : { running: false };
      store.setExecution(event.targetId, state);
      return { targetId: event.targetId, ...state };
    }
    case "set-execution-conditions": {
      getTarget(store, event.targetId);
      const conditions = event.conditions;
      if (!conditions || typeof conditions !== "object" || Array.isArray(conditions)) {
        throw invalidControl("conditions must be an object");
      }
      for (const [field, value] of Object.entries(conditions)) {
        if (field === "confirmation") {
          if (!["not-required", "granted", "denied"].includes(value)) {
            throw invalidControl("Invalid confirmation condition");
          }
        } else if (!["resourcesAvailable", "requiresNetwork", "networkAvailable"].includes(field)
            || typeof value !== "boolean") {
          throw invalidControl("Invalid execution condition");
        }
      }
      const merged = { ...store.getExecutionConditions(event.targetId), ...conditions };
      store.setExecutionConditions(event.targetId, merged);
      return { targetId: event.targetId, conditions: merged };
    }
    case "select-url-target": {
      getTarget(store, event.targetId);
      let parsed;
      try {
        parsed = parseFilterUrl(event.url);
      } catch {
        throw invalidControl("url must be an absolute URL");
      }
      if (!store.getFilters(event.targetId).some((filter) => matchesFilter(filter, parsed))) {
        throw invalidControl("Target filters must match the selected URL");
      }
      store.selectUrlTarget(event.url, event.targetId);
      return { url: event.url, targetId: event.targetId };
    }
    default:
      throw invalidControl("Unsupported simulated lifecycle event");
  }
};
