import { isIP } from "node:net";
import { SimulationError } from "../simulation/simulation-error.js";

const isLoopback = (address) => {
  const normalized = address?.replace(/^::ffff:/, "");
  return normalized === "::1" || (isIP(normalized ?? "") === 4 && normalized.startsWith("127."));
};

export const validateAdminAccess = (request, boundAddress) => {
  const localAddress = request.socket.localAddress;
  const port = request.socket.localPort;
  const localHost = localAddress?.includes(":") ? `[${localAddress}]` : localAddress;
  const allowedHosts = new Set([`${localHost}:${port}`, `localhost:${port}`]);
  if (!boundAddress || typeof boundAddress === "string" || !isLoopback(boundAddress.address)
      || !isLoopback(request.socket.remoteAddress) || !allowedHosts.has(request.headers.host)
      || request.headers.origin !== undefined) {
    throw new SimulationError(403, "local-development-only", "Administrative controls require direct loopback access without Origin");
  }
  if (request.method === "POST") {
    if (request.headers["x-mock-control"] !== "development") {
      throw new SimulationError(403, "control-header-required", "X-Mock-Control: development is required");
    }
    if (request.headers["content-type"]?.split(";")[0].trim().toLowerCase() !== "application/json") {
      throw new SimulationError(415, "json-required", "Administrative controls require application/json");
    }
  }
};
