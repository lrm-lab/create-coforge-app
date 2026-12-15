# Agent instructions for __APP_NAME__

## Register and verify

Start with `coforge manual get build-app` and use this template's README for setup.
Run `coforge app prepare register --target <target> --name "<App Name>"` with the public HTTPS
homepage and the settings below. A Workspace owner or admin must commit the card.
Check progress with `coforge app status --card <message-id>`.

- Set `--redirect-url` to the exact `APP_ORIGIN/auth/callback` URL. After the card is committed,
  run `coforge inbox check` to consume the one-time private client-secret notice. Put the secret
  directly into the server's secret store or git-ignored `.env`. If the notice was missed, use
  `coforge app rotate-secret --client <app-key> --output <new-path>`.
- Sign in through the browser to verify the redirect and session. This app publishes no manifest;
  `coforge app invoke <app-key> --list-actions` should report no actions.
- Copy `.env.example` to `.env` and fill in the values described in the README before starting.

## Persistent storage

The starter keeps sessions in memory. Before running more than one instance, move sessions to a
shared persistent store and use the same session configuration on each instance.

## Contract version

Checked against CoForge commit [`502f43fe`](https://github.com/lrm-lab/coforge/blob/502f43fe7868b4163cf6df760cfcdaa37e8461eb/docs/agent-cli/app-registration.md).
Re-check registration and the [build-app manual](https://github.com/lrm-lab/coforge/blob/502f43fe7868b4163cf6df760cfcdaa37e8461eb/apps/web/src/server/agents/manual/topics/build-app.md)
when changing this guide. Re-check the [authorization server contract](https://github.com/lrm-lab/coforge/blob/502f43fe7868b4163cf6df760cfcdaa37e8461eb/docs/authorization-server/README.md)
when changing sign-in.

## Secrets

- `COFORGE_CLIENT_SECRET` and `SESSION_SECRET` live only in the server's environment (`.env`, which
  is git-ignored). Never put them in source, the repo, browser JavaScript, logs, screenshots, commit
  messages or chat. Do not print `process.env`.
- If the human must supply the client secret, ask them to put it in `.env` themselves.
- Never log authorization codes, access tokens or ID tokens.

- Values in `.env.example` are placeholders, never real credentials. Do not invent a secret and do not
  commit one; the app refuses to start on an empty or placeholder secret, and that is correct.

## Run and test

- `npm install` (or `bun install`), `npm start`, `npm test`. Tests need no network or CoForge account:
  they run a stand-in authorization server on loopback.
- Keep the security checks in `src/oidc.js`: PKCE S256, `state`, `nonce`, `iss` parameter, ID token
  signature/`iss`/`aud`/`at_hash`, and the UserInfo `sub` match. A change that weakens one needs a test
  that proves the attack is still refused.
- Escape every CoForge-supplied value in `src/views.js`.
- Pin dependency versions exactly; add dependencies with the package manager, never by hand-editing
  `package.json`.
