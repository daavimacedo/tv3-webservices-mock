import { ApiError } from "./api-error.js";

export const validateVersion = (value = "2.0") => {
  const version = /^([1-9]\d*)\.(\d+)$/.exec(value);
  if (!version || version[1] !== "2") {
    throw new ApiError(100, "Unsupported API version");
  }
};
