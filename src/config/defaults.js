import { readFileSync } from "node:fs";

export const DEFAULTS = JSON.parse(
  readFileSync(new URL("../../config/development.json", import.meta.url), "utf8")
);
