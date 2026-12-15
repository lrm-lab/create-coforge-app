import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const contract = "502f43fe7868b4163cf6df760cfcdaa37e8461eb";
const templates = [
  ["pure-sign-in-web-app", "sessions", "verify the redirect"],
  ["hosted-http-action-service", "idempotency records", "--preflight"],
  ["oauth-http-action-service", "idempotency records", "--preflight"],
  ["hosted-dual-human-agent-app", "idempotency records", "--preflight"],
  ["local-cli-wrapper", "per-Agent", "local_cli"],
];

for (const [template, storage, verification] of templates) {
  test(`${template} documents the CoForge build and registration contract`, async () => {
    const guide = await readFile(new URL(`../templates/${template}/AGENTS.md`, import.meta.url), "utf8");
    for (const required of [
      "coforge manual get build-app",
      "coforge app prepare register",
      "Workspace owner or admin",
      "coforge inbox check",
      "coforge app invoke <app-key> --list-actions",
      contract,
      storage,
      verification,
    ]) {
      assert.ok(guide.includes(required), `AGENTS.md is missing: ${required}`);
    }
  });
}
