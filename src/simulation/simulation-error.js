export class SimulationError extends Error {
  constructor(status, code, description) {
    super(description);
    this.status = status;
    this.code = code;
  }
}

export const invalidControl = (description) => new SimulationError(400, "invalid-control", description);
