import { once } from "node:events";
import { request } from "node:http";
import { createMockServer } from "../../src/app.js";
import { createMemoryStore } from "../../src/state/memory-store.js";
import { createReceiverContext } from "../../src/simulation/receiver-context.js";

export const createFixture = async (t, options = {}) => {
  const store = createMemoryStore();
  const receiver = createReceiverContext();
  const failures = [];
  const server = createMockServer({
    store,
    receiver,
    onError: (error) => failures.push(error),
    ...options
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(async () => {
    server.closeAllConnections();
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    if (failures.length > 0) {
      throw new AggregateError(failures, "Unexpected internal mock failures");
    }
  });
  const send = (method, endpoint, body, headers = {}) => new Promise((resolve, reject) => {
    const payload = body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body);
    const outgoing = request({
      host: "127.0.0.1",
      port: server.address().port,
      method,
      path: endpoint,
      headers: {
        ...(payload === undefined ? {} : {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(payload)
        }),
        ...headers
      }
    }, (incoming) => {
      const chunks = [];
      incoming.on("data", (chunk) => chunks.push(chunk));
      incoming.on("error", reject);
      incoming.on("end", () => {
        const text = Buffer.concat(chunks).toString("utf8");
        try {
          resolve({
            status: incoming.statusCode,
            headers: incoming.headers,
            text,
            body: text.length === 0 ? undefined : JSON.parse(text)
          });
        } catch (error) {
          reject(error);
        }
      });
    });
    outgoing.on("error", reject);
    outgoing.end(payload);
  });
  return { store, receiver, send, server, port: server.address().port };
};

export const registration = (scheme = "st3test") => ({
  displayName: "Mock target",
  filters: [{ scheme }]
});

export const queryPath = (url, targetId) => "/tv3/target-apps"
  + (targetId === undefined ? "" : "/" + encodeURIComponent(targetId))
  + "?url=" + encodeURIComponent(url);
