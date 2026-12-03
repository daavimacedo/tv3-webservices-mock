import { createServer } from "node:http";
import { createHandler } from "./http/router.js";
import { createMemoryStore } from "./state/memory-store.js";
import { createReceiverContext } from "./simulation/receiver-context.js";
import { createLifecycle } from "./simulation/lifecycle.js";

export const createMockServer = ({
  store = createMemoryStore(),
  receiver = createReceiverContext(),
  mode = "development",
  onError = (error) => console.error("[mock] Internal failure", error)
} = {}) => {
  const server = createServer();
  const lifecycle = createLifecycle({ store, receiver });
  server.on("request", createHandler({
    store, receiver, mode, onError, lifecycle,
    getBoundAddress: () => server.address()
  }));
  return server;
};
