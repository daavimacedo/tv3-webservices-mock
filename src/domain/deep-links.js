import { ApiError, invalidArguments } from "../http/api-error.js";
import { getClientKey } from "../state/store.js";

export const consumeDeepLink = (store, client, targetId) => {
  const target = store.getTarget(targetId);
  if (!target) {
    throw invalidArguments(["targetId"]);
  }
  if (!client || client.type !== "associated" || client.runtime !== target.runtime
      || getClientKey(client) !== target.ownerKey) {
    throw new ApiError(106, "Client context does not correspond to the target runtime");
  }
  // No await between checking the caller and taking the pending URL.
  const url = store.takeDeepLink(targetId);
  if (url === undefined) {
    throw new ApiError(404, "No pending deep link in the current use session");
  }
  return { url };
};
