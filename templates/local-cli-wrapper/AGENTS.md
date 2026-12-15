# Agent instructions for __APP_NAME__

## Register and verify

Start with `coforge manual get build-app` and use this template's README for setup.
Run `coforge app prepare register --target <target> --name "<App Name>"` with the public HTTPS
homepage and the settings below. A Workspace owner or admin must commit the card.
Check progress with `coforge app status --card <message-id>`.

- Omit the redirect URL. If the committed card delivers a client-secret notice,
  `coforge inbox check` consumes it once. This template does not use the secret. Keep it out of
  the template's config, logs and chat.
- Publish `manifest.example.json` at the HTTPS homepage's well-known manifest path or register
  its exact URL with `--agent-manifest-url`. Use `coforge app invoke <app-key> --list-actions` to
  inspect the `local_cli` manifest. Install the package on the Agent's Computer and run its
  command locally.

## Persistent storage

Keep durable files in dedicated per-Agent storage on each Computer. If the tool needs shared state
across Computers, design that explicitly and preserve Agent and workspace isolation.

## Contract version

Checked against CoForge commit [`502f43fe`](https://github.com/lrm-lab/coforge/blob/502f43fe7868b4163cf6df760cfcdaa37e8461eb/docs/agent-cli/app-registration.md).
Re-check registration and the [build-app manual](https://github.com/lrm-lab/coforge/blob/502f43fe7868b4163cf6df760cfcdaa37e8461eb/apps/web/src/server/agents/manual/topics/build-app.md)
when changing this guide. Re-check the [Agent manifest contract](https://github.com/lrm-lab/coforge/blob/502f43fe7868b4163cf6df760cfcdaa37e8461eb/docs/agent-manifest/README.md)
when changing the manifest.

- The manifest command and npm bin name must stay the same. A local CLI manifest has no HTTP actions.
- Require dedicated storage for each Agent. Never fall back to the Computer user's home.
- Launch a known executable with validated arguments and an explicit environment, without shell expansion.
- Run `npm test` to verify the manifest and launch boundary after changing the command.
