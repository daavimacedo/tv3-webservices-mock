import { readJson } from "../http/read-json.js";
import { writeJson } from "../http/responses.js";
import { SimulationError, invalidControl } from "../simulation/simulation-error.js";
import { validateAdminAccess } from "./access.js";
import { getHealth } from "./health.js";

export const handleAdmin = async ({ request, response, pathname, lifecycle, getBoundAddress, onError }) => {
  try {
    validateAdminAccess(request, getBoundAddress());
    let result;
    if (request.method === "GET" && pathname === "/__mock/health") {
      result = getHealth();
    } else if (request.method === "GET" && pathname === "/__mock/state") {
      result = lifecycle.snapshot();
    } else {
      const operations = {
        "/__mock/fixtures": lifecycle.loadFixture,
        "/__mock/events": lifecycle.dispatch,
        "/__mock/client": lifecycle.selectClient,
        "/__mock/reset": lifecycle.reset
      };
      if (request.method !== "POST" || !Object.hasOwn(operations, pathname)) {
        throw new SimulationError(404, "unknown-control", "Administrative route or method is unavailable");
      }
      let body;
      try {
        body = await readJson(request, { maxBytes: 1048576 });
      } catch {
        throw invalidControl("Expected a JSON object of at most 1 MiB");
      }
      result = operations[pathname](body);
    }
    writeJson(response, 200, { ...result, mode: "mock" });
  } catch (error) {
    if (!(error instanceof SimulationError)) {
      onError(error);
    }
    const failure = error instanceof SimulationError
      ? error
      : new SimulationError(500, "simulation-failure", "Administrative simulation failed");
    writeJson(response, failure.status, { mode: "mock", error: failure.code, description: failure.message });
  }
};
