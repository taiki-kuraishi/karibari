# @karibari/auth-app

The Hono app behind the auth Worker (`apps/auth`): better-auth's endpoints under `/api/auth`
(sign-in, sessions, the OAuth provider and RFC 8693 token exchange), plus the routes around them.
It reads no Cloudflare runtime API, so the Worker only mounts it.

## Responsibilities

- In: `/api/auth/*` (with CORS for the trusted origins), `/api/callback-url`,
  `/.well-known/oauth-authorization-server/api/auth`, `/health`, building the better-auth
  instance per request from the env, and the env type the app reads (`AuthEnv`).
- Out: Worker configuration, bindings and the sign-in / consent SPA with its static assets
  (`apps/auth`), the better-auth config, schema and migrations (`@karibari/better-auth`).

## Usage

```ts
import { type AuthEnv, app } from "@karibari/auth-app";
```

## Tests

```sh
bun run --cwd packages/auth-app test
```

The specs run on Node. D1 is replaced by in-memory libSQL migrated with
`packages/better-auth/src/migrations`, and the Secrets Store by fixed test values.
