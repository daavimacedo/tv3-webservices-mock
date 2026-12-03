import { invalidArguments } from "../http/api-error.js";
import { parseFilterUrl, matchesFilter } from "./url-matcher.js";
import { describeTarget } from "./target-view.js";

export const queryTargets = (store, selectedServiceId, urlValue, targetId) => {
  const url = parseFilterUrl(urlValue);
  const target = targetId === undefined ? undefined : store.getTarget(targetId);
  if (targetId !== undefined && !target) {
    throw invalidArguments(["targetId"]);
  }
  const candidates = target ? [target] : store.listTargets();
  return {
    targetApps: candidates
      .filter((item) => item.serviceId === selectedServiceId)
      .filter((item) => store.getFilters(item.targetId).some((filter) => matchesFilter(filter, url)))
      .map((item) => describeTarget(store, item))
  };
};
