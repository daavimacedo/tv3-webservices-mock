import { getClientKey } from "../state/store.js";
import { invalidControl } from "../simulation/simulation-error.js";
import { validateRegistration } from "./registration.js";

const requireObject = (value, name) => {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw invalidControl(`${name} must be an object`);
  }
};

export const requireString = (value, name) => {
  if (typeof value !== "string" || value.length === 0) {
    throw invalidControl(`${name} must be a non-empty string`);
  }
  return value;
};

export const validateBaldFixture = (fixture) => {
  requireObject(fixture, "fixture");
  if (!Array.isArray(fixture.services) || fixture.services.length === 0) {
    throw invalidControl("services must be a non-empty array");
  }
  const serviceIds = new Set();
  const applicationKeys = new Set();
  return fixture.services.map((service) => {
    requireObject(service, "service");
    const serviceId = requireString(service.serviceId, "serviceId");
    if (serviceIds.has(serviceId)) {
      throw invalidControl("Duplicate serviceId in fixture");
    }
    serviceIds.add(serviceId);
    if (!Array.isArray(service.applications)) {
      throw invalidControl("applications must be an array");
    }
    const applications = service.applications.map((application) => {
      requireObject(application, "application");
      const client = {
        type: "associated",
        appId: requireString(application.appId, "appId"),
        serviceId,
        runtime: application.runtime,
        controlCode: application.controlCode
      };
      if (!["html5", "ncl"].includes(client.runtime)) {
        throw invalidControl("runtime must be html5 or ncl");
      }
      if (!["PRESENT", "AUTOSTART"].includes(client.controlCode)) {
        throw invalidControl("Explicit controlCode PRESENT or AUTOSTART is required");
      }
      const key = getClientKey(client);
      if (applicationKeys.has(key)) {
        throw invalidControl("Duplicate application identity in fixture");
      }
      applicationKeys.add(key);
      let targetApplication;
      if (Object.hasOwn(application, "targetApplication")) {
        requireObject(application.targetApplication, "targetApplication");
        // Build only the BALD target fields: targetId cannot redirect ownership.
        const target = application.targetApplication;
        const body = {};
        for (const field of ["displayName", "filters"]) {
          if (Object.hasOwn(target, field)) {
            body[field] = target[field];
          }
        }
        try {
          targetApplication = validateRegistration(body);
        } catch (error) {
          throw invalidControl(`Invalid targetApplication: ${error.message}`);
        }
      }
      return { client, targetApplication };
    });
    return { serviceId, applications };
  });
};
