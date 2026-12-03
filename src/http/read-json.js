import { invalidArguments } from "./api-error.js";

export const readJson = async (request, { maxBytes = Infinity } = {}) => {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size <= maxBytes) {
      chunks.push(chunk);
    }
  }
  if (size > maxBytes) {
    throw invalidArguments(["body"]);
  }
  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks));
    const body = JSON.parse(text);
    if (body === null || typeof body !== "object" || Array.isArray(body)) {
      throw new Error("Expected a JSON object");
    }
    return body;
  } catch {
    throw invalidArguments(["body"]);
  }
};
