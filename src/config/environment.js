import { DEFAULTS } from "./defaults.js";

export const loadConfig = (env = process.env) => {
  const portValue = env.MOCK_PORT ?? String(DEFAULTS.port);
  if (!/^\d+$/.test(portValue) || Number(portValue) > 65535) {
    throw new Error("MOCK_PORT must be an integer between 0 and 65535");
  }
  const host = env.MOCK_HOST ?? DEFAULTS.host;
  if (typeof host !== "string" || host.length === 0) {
    throw new Error("MOCK_HOST must not be empty");
  }
  const logLevel = env.LOG_LEVEL ?? DEFAULTS.logLevel;
  if (!["info", "error", "silent"].includes(logLevel)) {
    throw new Error("LOG_LEVEL must be info, error or silent");
  }
  return {
    host,
    port: Number(portValue),
    mode: env.NODE_ENV ?? DEFAULTS.mode,
    logLevel,
    client: {
      ...DEFAULTS.client,
      appId: env.MOCK_APP_ID ?? DEFAULTS.client.appId,
      serviceId: env.MOCK_SERVICE_ID ?? DEFAULTS.client.serviceId
    },
    currentServiceId: env.MOCK_CURRENT_SERVICE_ID === ""
      ? null
      : env.MOCK_CURRENT_SERVICE_ID ?? DEFAULTS.currentServiceId
  };
};
