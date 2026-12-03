import { ApiError, invalidArguments } from "../http/api-error.js";
import { validateTargetOperation } from "../validation/target-operation.js";
import { parseFilterUrl, matchesFilter } from "./url-matcher.js";
import { describeTarget } from "./target-view.js";

export const transitionExecution = (current, input) => {
  if (input.action === "start") {
    if (current.running) {
      throw new ApiError(401, "Simulated application is already running");
    }
    return { running: true, priority: input.priority };
  }
  if (input.action === "stop") {
    if (!current.running) {
      throw new ApiError(401, "Simulated application is already stopped");
    }
    return { running: false };
  }
  if (!current.running) {
    throw new ApiError(402, "Priority cannot change while the application is stopped");
  }
  return { running: true, priority: input.priority };
};

const checkConditions = (conditions, needsResources) => {
  if (conditions.confirmation === "denied") {
    throw new ApiError(102, "Simulated user confirmation was denied");
  }
  if (needsResources && !conditions.resourcesAvailable) {
    throw new ApiError(200, "Simulated platform resources are unavailable");
  }
  if (needsResources && conditions.requiresNetwork && !conditions.networkAvailable) {
    throw new ApiError(400, "Simulated required network resource is unavailable");
  }
};

export const executeTarget = (store, receiver, body) => {
  const input = validateTargetOperation(body);
  const selectedService = receiver.getSelectedServiceId();
  let target;
  let next;
  if (input.form === "id") {
    target = store.getTarget(input.targetId);
    if (!target) {
      throw invalidArguments(["targetId"]);
    }
    if (target.serviceId !== selectedService) {
      throw new ApiError(305, "Associated DTV service is not selected");
    }
    next = transitionExecution(store.getExecution(target.targetId), input);
  } else {
    const parsed = parseFilterUrl(input.url);
    const candidates = store.listTargets().filter((item) => item.serviceId === selectedService
      && store.getFilters(item.targetId).some((filter) => matchesFilter(filter, parsed)));
    if (candidates.length === 0) {
      throw new ApiError(403, "No executable target has a compatible URL filter");
    }
    if (candidates.length === 1) {
      [target] = candidates;
    } else {
      const selectedId = store.getUrlSelection(input.url);
      target = candidates.find((item) => item.targetId === selectedId);
      if (!target) {
        // Missing mock decision resource; not a normative conflict-resolution rule.
        throw new ApiError(200, "Mock requires an explicit target selection for this URL");
      }
    }
    next = { running: true, priority: "foreground" };
  }
  checkConditions(store.getExecutionConditions(target.targetId), input.form === "url" || input.action === "start");
  store.activateTarget(target.targetId, next, input.form === "url" ? input.url : undefined);
  return describeTarget(store, target);
};
