export class ApiError extends Error {
  constructor(code, description) {
    super(description);
    this.code = code;
  }
}

export const invalidArguments = (names) => new ApiError(
  101, `Invalid argument(s): ${names.join(", ")}`
);

export const missingArguments = (names) => new ApiError(
  105, `Missing argument(s): ${names.join(", ")}`
);
