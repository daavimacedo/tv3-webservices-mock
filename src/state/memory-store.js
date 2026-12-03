const DEFAULT_CONDITIONS = {
  resourcesAvailable: true,
  requiresNetwork: false,
  networkAvailable: true,
  confirmation: "not-required"
};

export const createMemoryStore = () => {
  const targets = new Map();
  const filtersByTarget = new Map();
  const targetByClient = new Map();
  const executionByTarget = new Map();
  const pendingDeepLinks = new Map();
  const conditionsByTarget = new Map();
  const urlSelections = new Map();
  let sequence = 0;
  let sessionVersion = 0;
  const requireTarget = (id) => {
    if (!targets.has(id)) {
      throw new Error("Target does not exist in the storage port");
    }
  };

  return {
    getTarget: (id) => structuredClone(targets.get(id)),
    listTargets: () => structuredClone([...targets.values()]),
    getFilters: (id) => structuredClone(filtersByTarget.get(id) ?? []),
    getTargetIdForClient: (key) => targetByClient.get(key),
    getExecution: (id) => structuredClone(executionByTarget.get(id) ?? { running: false }),
    getSessionVersion: () => sessionVersion,
    getExecutionConditions: (id) => structuredClone({ ...DEFAULT_CONDITIONS, ...conditionsByTarget.get(id) }),
    setExecutionConditions: (id, conditions) => {
      requireTarget(id);
      conditionsByTarget.set(id, structuredClone(conditions));
    },
    getUrlSelection: (url) => urlSelections.get(url),
    selectUrlTarget: (url, id) => {
      requireTarget(id);
      urlSelections.set(url, id);
    },
    setExecution: (id, state) => {
      requireTarget(id);
      executionByTarget.set(id, structuredClone(state));
    },
    activateTarget: (id, state, url) => {
      requireTarget(id);
      const detachedState = structuredClone(state);
      executionByTarget.set(id, detachedState);
      if (url !== undefined) {
        pendingDeepLinks.set(id, url);
      }
    },
    peekDeepLink: (id) => pendingDeepLinks.get(id),
    takeDeepLink: (id) => {
      // Synchronous read/delete is atomic within this single-process store.
      const url = pendingDeepLinks.get(id);
      pendingDeepLinks.delete(id);
      return url;
    },
    endSession: () => {
      pendingDeepLinks.clear();
      executionByTarget.clear();
      sessionVersion += 1;
    },
    createTargetId: () => {
      let id;
      do {
        sequence += 1;
        id = `target-${sequence}`;
      } while (targets.has(id));
      return id;
    },
    saveTarget: (target, filters, clientKey) => {
      const detachedTarget = structuredClone(target);
      const detachedFilters = structuredClone(filters);
      delete detachedTarget.running;
      delete detachedTarget.priority;
      targets.set(target.targetId, detachedTarget);
      filtersByTarget.set(target.targetId, detachedFilters);
      targetByClient.set(clientKey, target.targetId);
    },
    removeTargetForClient: (clientKey) => {
      const id = targetByClient.get(clientKey);
      if (id === undefined) {
        return undefined;
      }
      targets.delete(id);
      filtersByTarget.delete(id);
      executionByTarget.delete(id);
      pendingDeepLinks.delete(id);
      conditionsByTarget.delete(id);
      for (const [url, targetId] of urlSelections) {
        if (targetId === id) {
          urlSelections.delete(url);
        }
      }
      for (const [key, targetId] of targetByClient) {
        if (targetId === id) {
          targetByClient.delete(key);
        }
      }
      return id;
    },
    snapshot: () => structuredClone({
      targets: [...targets],
      filters: [...filtersByTarget],
      clients: [...targetByClient],
      execution: [...executionByTarget],
      pendingDeepLinks: [...pendingDeepLinks],
      conditions: [...conditionsByTarget],
      urlSelections: [...urlSelections],
      sessionVersion,
      sequence
    }),
    reset: () => {
      targets.clear();
      filtersByTarget.clear();
      targetByClient.clear();
      executionByTarget.clear();
      pendingDeepLinks.clear();
      conditionsByTarget.clear();
      urlSelections.clear();
      sessionVersion += 1;
      sequence = 0;
    }
  };
};
