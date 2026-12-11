import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { runInNewContext } from "node:vm";
import ts from "typescript";
import { NextRequest } from "next/server.js";

const compiled = ts.transpileModule(
  readFileSync(new URL("../middleware.ts", import.meta.url), "utf8"),
  { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } },
).outputText;
const exports = {};
runInNewContext(compiled, {
  exports, require: createRequire(import.meta.url), crypto: webcrypto, btoa, process, Headers,
});

// Exercise the real middleware for direct access and TLS terminated by a proxy.
for (const { url, forwardedProto, upgrade } of [
  { url: "http://137.184.55.83/", upgrade: false },
  { url: "https://mundosonoro.com/", upgrade: true },
  { url: "https://mundosonoro.com/beat/test", upgrade: true },
  { url: "https://mundosonoro.com/purchase/test", upgrade: true },
  { url: "https://mundosonoro.com/subscribe", upgrade: true },
  { url: "http://frontend:3000/", forwardedProto: "http", upgrade: false },
  { url: "http://frontend:3000/", forwardedProto: "https", upgrade: true },
  { url: "http://frontend:3000/", forwardedProto: "https, http", upgrade: true },
]) {
  const headers = forwardedProto ? { "x-forwarded-proto": forwardedProto } : {};
  const response = exports.middleware(new NextRequest(url, { headers }));
  const policy = response.headers.get("content-security-policy");
  assert.ok(policy, `Missing CSP for ${url}`);
  assert.equal(policy.split("; ").includes("upgrade-insecure-requests"), upgrade,
    `Incorrect HTTPS upgrade policy for ${url} (${forwardedProto ?? "direct"})`);
  assert.match(policy, /script-src 'self' 'nonce-[^']+'/);
  assert.ok(policy.includes("object-src 'none'"));
  assert.equal(response.headers.get("x-middleware-request-content-security-policy"), policy);
}

console.log("Security headers: HTTP staging and direct/proxied HTTPS passed.");
