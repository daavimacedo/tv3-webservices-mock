import { invalidArguments, missingArguments } from "../http/api-error.js";

const SCHEME_PATTERN = /^[A-Za-z][A-Za-z0-9+.-]*$/;
const hasField = (object, field) => Object.hasOwn(object, field);

export const validateRegistration = (body) => {
  const missing = [];
  const invalid = [];
  if (!hasField(body, "targetId") && !hasField(body, "displayName")) {
    missing.push("displayName");
  }
  if (!hasField(body, "filters")) {
    missing.push("filters");
  }
  for (const field of ["targetId", "displayName"]) {
    if (hasField(body, field) && typeof body[field] !== "string") {
      invalid.push(field);
    }
  }
  if (hasField(body, "filters")) {
    if (!Array.isArray(body.filters) || body.filters.length === 0) {
      invalid.push("filters");
    } else {
      body.filters.forEach((filter, index) => {
        const prefix = `filters[${index}]`;
        if (filter === null || typeof filter !== "object" || Array.isArray(filter)) {
          invalid.push(prefix);
          return;
        }
        if (!hasField(filter, "scheme")) {
          missing.push(`${prefix}.scheme`);
        } else if (typeof filter.scheme !== "string" || !SCHEME_PATTERN.test(filter.scheme)) {
          invalid.push(`${prefix}.scheme`);
        }
        for (const field of ["host", "path"]) {
          if (hasField(filter, field) && typeof filter[field] !== "string") {
            invalid.push(`${prefix}.${field}`);
          }
        }
      });
    }
  }
  if (missing.length > 0) {
    throw missingArguments(missing);
  }
  if (invalid.length > 0) {
    throw invalidArguments(invalid);
  }
  return {
    ...(hasField(body, "targetId") ? { targetId: body.targetId } : {}),
    ...(hasField(body, "displayName") ? { displayName: body.displayName } : {}),
    filters: body.filters.map((filter) => ({
      scheme: filter.scheme,
      ...(hasField(filter, "host") ? { host: filter.host } : {}),
      ...(hasField(filter, "path") ? { path: filter.path } : {})
    }))
  };
};
