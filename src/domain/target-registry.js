import { invalidArguments } from "../http/api-error.js";
import { getClientKey } from "../state/store.js";
import { validateRegistration } from "../validation/registration.js";
import { describeTarget } from "./target-view.js";

export const registerTarget = (store, client, body) => {
  const input = validateRegistration(body);
  const clientKey = getClientKey(client);
  const existingId = input.targetId ?? store.getTargetIdForClient(clientKey);
  const existing = existingId === undefined ? undefined : store.getTarget(existingId);
  if (existingId !== undefined && !existing) {
    throw invalidArguments(["targetId"]);
  }
  const target = existing
    ? { ...existing, displayName: input.displayName ?? existing.displayName }
    : {
      targetId: store.createTargetId(),
      displayName: input.displayName,
      ownerKey: clientKey,
      serviceId: client.serviceId,
      runtime: client.runtime
    };
  store.saveTarget(target, input.filters, target.ownerKey);
  return describeTarget(store, target);
};
