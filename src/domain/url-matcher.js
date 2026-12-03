import { invalidArguments } from "../http/api-error.js";

// Literal component matching is the MVP policy, not a complete ABNT algorithm.
export const parseFilterUrl = (value) => {
  if (typeof value !== "string") {
    throw invalidArguments(["url"]);
  }
  const parts = /^([A-Za-z][A-Za-z0-9+.-]*):(?:\/\/([^/?#]*))?([^?#]*)/.exec(value);
  try {
    if (!parts) {
      throw new Error("Expected an absolute URL");
    }
    new URL(value);
  } catch {
    throw invalidArguments(["url"]);
  }
  let host;
  if (parts[2] !== undefined) {
    const authority = parts[2].slice(parts[2].lastIndexOf("@") + 1);
    host = authority.startsWith("[")
      ? authority.slice(0, authority.indexOf("]") + 1)
      : authority.replace(/:\d*$/, "");
  }
  return { scheme: parts[1], host, path: parts[3] };
};

export const matchesFilter = (filter, url) => ["scheme", "host", "path"].every(
  (field) => !Object.hasOwn(filter, field) || filter[field] === url[field]
);
