# NEXUS MONOREPO

Run `node workspace.mjs` at the repository root to inventory immediate child directories containing `package.json` files and report malformed manifests. Pass a different root path as the first argument. The workspace inspector uses Node built-ins only.

## Runtime requirements

- Node.js 20 or newer
- No third-party runtime dependencies

## Scope and safety

This repository starts with a small executable baseline. Integrations must be added behind explicit interfaces, validated inputs, least-privilege credentials, and reproducible tests. No secrets belong in source control.
