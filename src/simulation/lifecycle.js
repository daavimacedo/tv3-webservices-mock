import { registerTarget } from "../domain/target-registry.js";
import { describeTarget } from "../domain/target-view.js";
import { getClientKey } from "../state/store.js";
import { validateBaldFixture, requireString } from "../validation/bald-fixture.js";
import { SimulationError } from "./simulation-error.js";
import { dispatchExecutionControl } from "./execution-controls.js";

export const createLifecycle = ({ store, receiver }) => {
  const findApplication = (identity) => {
    requireString(identity.serviceId, "serviceId");
    requireString(identity.appId, "appId");
    const application = receiver.getApplication(identity);
    if (!application) {
      throw new SimulationError(404, "unknown-application", "Application is not in the simulated private base");
    }
    return application;
  };

  return {
    loadFixture: (fixture) => {
      const services = validateBaldFixture(fixture);
      // Validate the entire merge before changing catalogs or allocating IDs.
      for (const service of services) {
        for (const { client } of service.applications) {
          const existing = receiver.getApplication(client);
          if (existing && existing.runtime !== client.runtime) {
            throw new SimulationError(409, "identity-conflict", "Existing platform identity has a different runtime");
          }
        }
      }
      const registrations = [];
      for (const service of services) {
        receiver.addService(service.serviceId);
        for (const { client, targetApplication } of service.applications) {
          receiver.registerApplication(client);
          if (targetApplication) {
            const existingId = store.getTargetIdForClient(getClientKey(client));
            const target = existingId === undefined
              ? registerTarget(store, client, targetApplication)
              : describeTarget(store, store.getTarget(existingId));
            registrations.push({ ...target, retained: existingId !== undefined });
          }
        }
      }
      return { registrations };
    },
    selectClient: (identity) => {
      receiver.setClient(findApplication(identity));
      return { client: receiver.getClient() };
    },
    dispatch: (event) => {
      switch (event.type) {
        case "select-service": {
          const serviceId = requireString(event.serviceId, "serviceId");
          if (!receiver.hasService(serviceId)) {
            throw new SimulationError(404, "unknown-service", "Service is not in the simulated catalog");
          }
          receiver.selectService(serviceId);
          return { currentServiceId: serviceId };
        }
        case "deselect-service":
          receiver.selectService(null);
          return { currentServiceId: null };
        case "remove-application": {
          const client = findApplication(event);
          const targetId = store.removeTargetForClient(getClientKey(client));
          receiver.removeApplication(client);
          return { removed: { serviceId: client.serviceId, appId: client.appId }, targetId: targetId ?? null };
        }
        default:
          return dispatchExecutionControl(store, event);
      }
    },
    reset: () => {
      store.reset();
      receiver.reset();
      return { reset: true };
    },
    snapshot: () => ({
      receiver: receiver.snapshot(),
      session: store.snapshot(),
      targetApps: store.listTargets().map((target) => describeTarget(store, target))
    })
  };
};
