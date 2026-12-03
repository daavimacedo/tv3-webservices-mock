import assert from "node:assert/strict";
import test from "node:test";
import { validateAdminAccess } from "../../src/admin/access.js";

test("Administrative access rejects wildcard listeners, non-loopback peers and misleading Host", () => {
  const request = {
    method: "POST",
    headers: { host: "127.0.0.1:1234", "content-type": "application/json", "x-mock-control": "development" },
    socket: { localAddress: "127.0.0.1", localPort: 1234, remoteAddress: "127.0.0.1" }
  };
  assert.doesNotThrow(() => validateAdminAccess(request, { address: "127.0.0.1" }));
  for (const address of ["0.0.0.0", "::", "192.168.1.2"]) {
    assert.throws(() => validateAdminAccess(request, { address }), { status: 403 });
  }
  const remote = structuredClone(request);
  remote.socket.remoteAddress = "192.168.1.3";
  assert.throws(() => validateAdminAccess(remote, { address: "127.0.0.1" }), { status: 403 });
  const rebinding = structuredClone(request);
  rebinding.headers.host = "evil.example:1234";
  assert.throws(() => validateAdminAccess(rebinding, { address: "127.0.0.1" }), { status: 403 });
  const ipv6 = structuredClone(request);
  ipv6.socket = { localAddress: "::1", localPort: 1234, remoteAddress: "::1" };
  ipv6.headers.host = "[::1]:1234";
  assert.doesNotThrow(() => validateAdminAccess(ipv6, { address: "::1" }));
});
