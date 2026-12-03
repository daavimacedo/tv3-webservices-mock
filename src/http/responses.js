export const API_VERSION = "2.0";
export const ALLOWED_HEADERS = "Content-Type, Authorization, bind-token, Accept, Accept-Version";

export const writeJson = (response, status, body, headers = {}) => {
  response.writeHead(status, {
    "Content-Type": "application/json",
    ...headers
  });
  response.end(JSON.stringify(body));
};

export const normativeHeaders = () => ({
  "API-Version": API_VERSION,
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Expose-Headers": "API-Version"
});

export const writePreflight = (response, methods) => {
  response.writeHead(200, {
    ...normativeHeaders(),
    "Content-Type": "application/json",
    "Access-Control-Allow-Methods": methods.join(", "),
    "Access-Control-Allow-Headers": ALLOWED_HEADERS
  });
  response.end();
};
