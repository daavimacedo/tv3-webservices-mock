import { invalidArguments, missingArguments } from "../http/api-error.js";
import { parseFilterUrl } from "../domain/url-matcher.js";

export const validateTargetOperation = (body) => {
  const has = (field) => Object.hasOwn(body, field);
  if (has("url")) {
    if (["targetId", "action", "priority"].some(has)) {
      throw invalidArguments(["body"]);
    }
    parseFilterUrl(body.url);
    return { form: "url", url: body.url };
  }
  if (!has("targetId")) {
    throw missingArguments([has("action") || has("priority") ? "targetId" : "url"]);
  }
  const invalid = [];
  if (typeof body.targetId !== "string") {
    invalid.push("targetId");
  }
  if (has("action") && !["start", "stop"].includes(body.action)) {
    invalid.push("action");
  }
  if (has("priority") && !["foreground", "background"].includes(body.priority)) {
    invalid.push("priority");
  }
  if (invalid.length > 0) {
    throw invalidArguments(invalid);
  }
  return {
    form: "id",
    targetId: body.targetId,
    action: has("action") ? body.action : has("priority") ? undefined : "start",
    priority: body.priority ?? "foreground"
  };
};
