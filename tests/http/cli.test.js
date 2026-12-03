import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("CLI startup: configured loopback endpoint and documented request fixtures", { timeout: 15000 }, async (t) => {
  const projectRoot = new URL("../../", import.meta.url);
  const child = spawn(process.execPath, ["src/server.js"], {
    cwd: projectRoot,
    env: {
      ...process.env,
      MOCK_HOST: "127.0.0.1",
      MOCK_PORT: "0",
      MOCK_APP_ID: "cli-app",
      MOCK_SERVICE_ID: "cli-service",
      MOCK_CURRENT_SERVICE_ID: "cli-service",
      LOG_LEVEL: "info",
      NODE_ENV: "development"
    },
    windowsHide: true,
    stdio: ["ignore", "pipe", "pipe"]
  });
  t.after(async () => {
    if (child.exitCode === null && child.signalCode === null) {
      const exit = once(child, "exit");
      child.kill();
      await exit;
    }
  });
  let stderr = "";
  child.stderr.on("data", (chunk) => {
    stderr += chunk;
  });
  const baseUrl = await new Promise((resolve, reject) => {
    let output = "";
    const timer = setTimeout(() => reject(new Error("CLI startup timed out: " + stderr)), 10000);
    child.once("error", (error) => {
      clearTimeout(timer);
      reject(error);
    });
    child.once("exit", () => {
      clearTimeout(timer);
      reject(new Error("CLI exited before startup: " + stderr));
    });
    child.stdout.on("data", (chunk) => {
      output += chunk;
      const match = /Listening at (http:\/\/127\.0\.0\.1:\d+); not receiver conformance evidence/.exec(output);
      if (match) {
        clearTimeout(timer);
        resolve(match[1]);
      }
    });
  });
  const initialBody = await readFile(new URL("examples/register-target.json", projectRoot), "utf8");
  const registered = await fetch(baseUrl + "/tv3/register-target", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: initialBody
  });
  assert.equal(registered.status, 200);
  const target = await registered.json();
  assert.equal(target.targetId, "target-1");
  assert.deepEqual(target.filters, JSON.parse(initialBody).filters);
  for (const url of ["https://target.example/deep-link-test", "MyTargetApp://screen/about"]) {
    const listed = await fetch(baseUrl + "/tv3/target-apps?url=" + encodeURIComponent(url));
    assert.deepEqual((await listed.json()).targetApps, [target]);
  }
  const replacement = await readFile(new URL("examples/replace-filters.json", projectRoot), "utf8");
  const updated = await fetch(baseUrl + "/tv3/register-target", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: replacement
  });
  assert.equal(updated.status, 200);
  assert.deepEqual(await updated.json(), { ...target, filters: [{ scheme: "updated047" }] });
  const old = await fetch(baseUrl + "/tv3/target-apps?url=" + encodeURIComponent("https://target.example/deep-link-test"));
  assert.deepEqual(await old.json(), { targetApps: [] });
  const health = await fetch(baseUrl + "/__mock/health");
  assert.deepEqual(await health.json(), { mode: "mock", status: "ok" });
  const reset = await fetch(baseUrl + "/__mock/reset", {
    method: "POST", headers: { "Content-Type": "application/json", "X-Mock-Control": "development" }, body: "{}"
  });
  assert.equal(reset.status, 200);
  assert.equal((await fetch(baseUrl + "/tv3/register-target", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: initialBody
  })).status, 200);
  for (const example of ["start-target.json", "stop-target.json", "activate-target.json"]) {
    const body = await readFile(new URL("examples/" + example, projectRoot), "utf8");
    const result = await fetch(baseUrl + "/tv3/target-apps", {
      method: "POST", headers: { "Content-Type": "application/json" }, body
    });
    assert.equal(result.status, 200);
  }
  const pending = await fetch(baseUrl + "/tv3/deep-link/target-1");
  assert.deepEqual(await pending.json(), JSON.parse(await readFile(new URL("examples/activate-target.json", projectRoot), "utf8")));
  const consumed = await fetch(baseUrl + "/tv3/deep-link/target-1");
  assert.equal(consumed.status, 404);
  assert.equal((await consumed.json()).error, 404);
  assert.equal(stderr, "");
});
