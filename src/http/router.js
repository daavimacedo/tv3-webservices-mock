import { ApiError, invalidArguments, missingArguments } from "./api-error.js";
import { readJson } from "./read-json.js";
import { validateVersion } from "./version.js";
import { normativeHeaders, writeJson, writePreflight } from "./responses.js";
import { registerTarget } from "../domain/target-registry.js";
import { queryTargets } from "../domain/target-query.js";
import { handleAdmin } from "../admin/router.js";
import { executeTarget } from "../domain/target-execution.js";
import { consumeDeepLink } from "../domain/deep-links.js";

const decodeTargetId = (value) => {
  try {
    return decodeURIComponent(value);
  } catch {
    throw invalidArguments(["targetId"]);
  }
};

export const createHandler = ({ store, receiver, mode, onError, lifecycle, getBoundAddress }) => async (request, response) => {
  const queryStart = request.url.indexOf("?");
  const pathname = queryStart === -1 ? request.url : request.url.slice(0, queryStart);
  const query = queryStart === -1 ? "" : request.url.slice(queryStart + 1);
  const isNormative = pathname === "/tv3" || pathname.startsWith("/tv3/");
  const headers = isNormative ? normativeHeaders() : {};
  try {
    if (mode === "development" && pathname.startsWith("/__mock/")) {
      await handleAdmin({ request, response, pathname, lifecycle, getBoundAddress, onError });
      return;
    }
    if (isNormative) {
      validateVersion(request.headers["accept-version"]);
    }
    const registration = pathname === "/tv3/register-target";
    const listing = /^\/tv3\/target-apps(?:\/([^/]+))?$/.exec(pathname);
    const deepLink = /^\/tv3\/deep-link(?:\/([^/]+))?\/?$/.exec(pathname);
    const execution = pathname === "/tv3/target-apps";
    const methods = registration ? ["POST", "OPTIONS"]
      : execution ? ["GET", "POST", "OPTIONS"] : listing || deepLink ? ["GET", "OPTIONS"] : [];
    if (!methods.includes(request.method)) {
      throw new ApiError(100, "API route or method is not implemented by this mock");
    }
    if (request.method === "OPTIONS") {
      writePreflight(response, methods);
      return;
    }
    if (deepLink) {
      if (deepLink[1] === undefined) {
        throw missingArguments(["targetId"]);
      }
      const result = consumeDeepLink(store, receiver.getClient(), decodeTargetId(deepLink[1]));
      writeJson(response, 200, result, headers);
      return;
    }
    if (registration || (execution && request.method === "POST")) {
      const client = receiver.getClient();
      const version = client ? receiver.getApplicationVersion(client) : undefined;
      const sessionVersion = store.getSessionVersion();
      const body = await readJson(request);
      if (!client || receiver.getApplicationVersion(client) !== version) {
        throw new ApiError(106, "No associated runtime is selected in the mock");
      }
      if (store.getSessionVersion() !== sessionVersion) {
        throw new ApiError(200, "Mock use session ended while the request was pending");
      }
      const result = registration ? registerTarget(store, client, body) : executeTarget(store, receiver, body);
      writeJson(response, 200, result, headers);
      return;
    }
    const params = new URLSearchParams(query);
    if (!params.has("url")) {
      throw missingArguments(["url"]);
    }
    if (params.getAll("url").length !== 1) {
      throw invalidArguments(["url"]);
    }
    const targetId = listing[1] === undefined ? undefined : decodeTargetId(listing[1]);
    const result = queryTargets(store, receiver.getSelectedServiceId(), params.get("url"), targetId);
    writeJson(response, 200, result, headers);
  } catch (error) {
    if (!(error instanceof ApiError)) {
      onError(error);
    }
    const failure = error instanceof ApiError
      ? error
      : new ApiError(200, "Mock platform resource is unavailable");
    writeJson(response, 404, { error: failure.code, description: failure.message }, headers);
  }
};
