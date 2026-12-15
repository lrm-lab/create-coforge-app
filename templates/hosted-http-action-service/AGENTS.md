# Agent instructions for __APP_NAME__

## Register and verify

Start with `coforge manual get build-app` and use this template's README for setup.
Run `coforge app prepare register --target <target> --name "<App Name>"` with the public HTTPS
homepage and the settings below. A Workspace owner or admin must commit the card.
Check progress with `coforge app status --card <message-id>`.

- Omit the redirect URL. If the committed card delivers a client-secret notice,
  `coforge inbox check` consumes it once. This template does not use the secret. Keep it out of
  the template's config, logs and chat.
- Serve the HTTPS manifest at `/.well-known/coforge-agent-manifest.json` on the app's homepage
  origin, or register its exact URL with `--agent-manifest-url`. Run
  `coforge app invoke <app-key> --list-actions` and `coforge app invoke <app-key> <action> --preflight`
  before making a live call.
- Copy `.env.example` to `.env` and set `COFORGE_ISSUER`, `COFORGE_CLIENT_ID`, and
  `APP_ORIGIN`. Run `npm install`, `npm test`, and `npm start`.

## Persistent storage

The starter keeps notes and idempotency records in memory. Before running more than one instance,
move this state to a shared persistent store. Preserve workspace isolation and make idempotency
checks and writes atomic where the template uses them.

## Contract version

Checked against CoForge commit [`502f43fe`](https://github.com/lrm-lab/coforge/blob/502f43fe7868b4163cf6df760cfcdaa37e8461eb/docs/agent-cli/app-registration.md).
Re-check registration and the [build-app manual](https://github.com/lrm-lab/coforge/blob/502f43fe7868b4163cf6df760cfcdaa37e8461eb/apps/web/src/server/agents/manual/topics/build-app.md)
when changing this guide. Re-check the [Agent manifest contract](https://github.com/lrm-lab/coforge/blob/502f43fe7868b4163cf6df760cfcdaa37e8461eb/docs/agent-manifest/README.md)
when changing the manifest. Refresh the vendored schema and its source record in `test/fixtures/` when the schema changes.

## Secrets and trust

- This service holds no CoForge secret. If you add credentials for your own backends, they live in the
  server environment (`.env`, git-ignored) only: never in source, the repo, logs, browser JavaScript or chat.
- Never log or echo an access token. Everything an Agent sends (input, headers) is untrusted: validate it.
- Do not skip token verification, even temporarily. Tests sign tokens with a local key; use that.

## Changing actions

- Edit `src/manifest.js` first: an action, its `input_schema`, `required_scopes` (sorted, only Login with CoForge scopes: `openid`, `profile`, `identity`, `email`; `[]` is identity only), `idempotency`
  and `effect` (a GET is `read` and `safe`; a `key_required` action names its `idempotency_header`).
  Add the matching handler in `src/app.js`. The service refuses to boot with an action lacking a handler.
- `npm test` validates the manifest against the vendored schema and the coherence rules. Add a test
  for each new action: success, bad input, missing scope.
- Pin dependency versions exactly; add them with the package manager, never by hand-editing `package.json`.
