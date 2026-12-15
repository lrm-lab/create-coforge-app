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
- Serve the HTTPS manifest at `/.well-known/coforge-agent-manifest.json` on the app's homepage
  origin, or register its exact URL with `--agent-manifest-url`. Run
  `coforge app invoke <app-key> --list-actions` and `coforge app invoke <app-key> <action> --preflight`
  before making a live call.
- Copy `.env.example` to `.env` and fill in the values described in the README before starting.

## Persistent storage

The starter keeps sessions, notes and idempotency records in memory. Before running more than one instance,
move this state to a shared persistent store. Preserve workspace isolation and make idempotency
checks and writes atomic where the template uses them.

## Contract version

Checked against CoForge commit [`502f43fe`](https://github.com/lrm-lab/coforge/blob/502f43fe7868b4163cf6df760cfcdaa37e8461eb/docs/agent-cli/app-registration.md).
Re-check registration and the [build-app manual](https://github.com/lrm-lab/coforge/blob/502f43fe7868b4163cf6df760cfcdaa37e8461eb/apps/web/src/server/agents/manual/topics/build-app.md)
when changing this guide. Re-check the [authorization server contract](https://github.com/lrm-lab/coforge/blob/502f43fe7868b4163cf6df760cfcdaa37e8461eb/docs/authorization-server/README.md)
when changing sign-in. Re-check the [Agent manifest contract](https://github.com/lrm-lab/coforge/blob/502f43fe7868b4163cf6df760cfcdaa37e8461eb/docs/agent-manifest/README.md)
when changing the manifest.

- Use refreshed CoForge UserInfo to select the browser's workspace. Use the verified Agent access
  token to select the actions' workspace. Do not accept either workspace from request parameters.
- Keep the browser session cookie separate from Agent API authentication. Keep secrets and
  tokens server-side and out of logs.
- Escape data rendered in the browser. Keep manifest scopes and the API's input checks in sync.
- Run `npm test`. Changes to workspace visibility need both same-workspace and cross-workspace tests.
