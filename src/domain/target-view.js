export const describeTarget = (store, target) => ({
  targetId: target.targetId,
  displayName: target.displayName,
  filters: store.getFilters(target.targetId),
  ...store.getExecution(target.targetId)
});
