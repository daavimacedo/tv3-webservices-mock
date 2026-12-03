import { DEFAULTS } from "../config/defaults.js";
import { getClientKey } from "../state/store.js";

const validateClient = (client) => {
  if (!client || client.type !== "associated") {
    throw new Error("The MVP requires a simulated associated local client");
  }
  for (const field of ["appId", "serviceId", "runtime"]) {
    if (typeof client[field] !== "string" || client[field].length === 0) {
      throw new Error(`Invalid simulated client field: ${field}`);
    }
  }
  return structuredClone(client);
};

const validateService = (serviceId) => {
  if (serviceId !== null && (typeof serviceId !== "string" || serviceId.length === 0)) {
    throw new Error("Selected service must be a non-empty string or null");
  }
  return serviceId;
};

export const createReceiverContext = ({
  client = DEFAULTS.client,
  currentServiceId = DEFAULTS.currentServiceId
} = {}) => {
  const initialClient = validateClient(client);
  const initialService = validateService(currentServiceId);
  let activeClient = structuredClone(initialClient);
  let selectedServiceId = initialService;
  const applications = new Map();
  const applicationVersions = new Map();
  const services = new Set();
  let generation = 0;
  const registerApplication = (client) => {
    const validated = validateClient(client);
    const key = getClientKey(validated);
    const existing = applications.get(key);
    if (existing && existing.runtime !== validated.runtime) {
      throw new Error("A platform identity cannot change its runtime");
    }
    if (!existing) {
      applications.set(key, validated);
      generation += 1;
      applicationVersions.set(key, generation);
    }
    services.add(validated.serviceId);
    return structuredClone(applications.get(key));
  };
  const reset = () => {
    applications.clear();
    applicationVersions.clear();
    services.clear();
    registerApplication(initialClient);
    if (initialService !== null) {
      services.add(initialService);
    }
    activeClient = structuredClone(initialClient);
    selectedServiceId = initialService;
  };
  reset();
  return {
    getClient: () => structuredClone(activeClient),
    getSelectedServiceId: () => selectedServiceId,
    hasService: (serviceId) => services.has(serviceId),
    addService: (serviceId) => {
      if (validateService(serviceId) === null) {
        throw new Error("A catalog service cannot be null");
      }
      services.add(serviceId);
    },
    registerApplication,
    getApplication: (identity) => structuredClone(applications.get(getClientKey(identity))),
    getApplicationVersion: (identity) => applicationVersions.get(getClientKey(identity)),
    removeApplication: (identity) => {
      const key = getClientKey(identity);
      const removed = applications.delete(key);
      applicationVersions.delete(key);
      if (activeClient && getClientKey(activeClient) === key) {
        activeClient = null;
      }
      return removed;
    },
    setClient: (nextClient) => {
      activeClient = registerApplication(nextClient);
    },
    selectService: (serviceId) => {
      selectedServiceId = validateService(serviceId);
      if (serviceId !== null) {
        services.add(serviceId);
      }
    },
    snapshot: () => structuredClone({
      services: [...services],
      applications: [...applications.values()],
      client: activeClient,
      currentServiceId: selectedServiceId
    }),
    reset
  };
};
