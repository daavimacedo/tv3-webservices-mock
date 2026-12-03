/**
 * Synchronous storage port used by the MVP domain.
 *
 * getTarget(id), listTargets(), getFilters(id), getTargetIdForClient(key)
 * return detached values. createTargetId() allocates an opaque identifier.
 * saveTarget(target, filters, clientKey) commits a validated registration.
 * getExecution/setExecution keep execution state separate from metadata.
 * activateTarget(id, state, url?) commits execution and optional pending URL.
 * peekDeepLink/takeDeepLink expose non-consuming inspection / atomic consumption.
 * get/setExecutionConditions and getUrlSelection/selectUrlTarget are mock policies.
 * endSession() clears volatile execution/calls, preserving targets/filters/identity.
 * getSessionVersion() invalidates requests spanning session termination/reset.
 * removeTargetForClient(key) removes metadata, filters, execution, calls and policies.
 * reset() clears all test state; snapshot() supports development assertions.
 *
 * An asynchronous backend will require an explicit transactional port revision.
 * Session-only deep links must not be persisted with target identities later.
 */
export const getClientKey = (client) => JSON.stringify([client.serviceId, client.appId]);
