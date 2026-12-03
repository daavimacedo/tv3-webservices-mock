import { createMockServer } from "./app.js";
import { loadConfig } from "./config/environment.js";
import { createReceiverContext } from "./simulation/receiver-context.js";

const config = loadConfig();
const receiver = createReceiverContext(config);
const server = createMockServer({
  receiver,
  mode: config.mode,
  onError: (error) => {
    if (config.logLevel !== "silent") {
      console.error("[mock] Internal failure", error);
    }
  }
});

server.on("error", (error) => {
  if (config.logLevel !== "silent") {
    console.error("[mock] Server failure", error.message);
  }
  process.exitCode = 1;
});
server.listen(config.port, config.host, () => {
  if (config.logLevel === "info") {
    const address = server.address();
    const host = address.address.includes(":") ? `[${address.address}]` : address.address;
    console.log(`[mock] Listening at http://${host}:${address.port}; not receiver conformance evidence`);
  }
});

const shutdown = () => {
  server.close();
  server.closeIdleConnections();
};
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
