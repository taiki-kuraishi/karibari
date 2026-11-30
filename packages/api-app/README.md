# @karibari/api-app

The Hono app behind the api Worker (`apps/api`): the REST routes the viewer and the MCP tools
call, with their auth and CORS middleware. It reads no Cloudflare runtime API, so it runs
wherever a `fetch` handler can be mounted; the Worker only mounts it.

## Responsibilities

- In: the routes under `/api/*` and `/health`, the auth, CORS and dependency-injection
  middleware, the env type the app reads (`ApiEnv`), and the typed RPC client
  (`@karibari/api-app/client`).
- Out: Worker configuration and bindings (`apps/api`), the database schema and migrations
  (`@karibari/db`), the auth server (`@karibari/auth-app`).

## Usage

```ts
import { type ApiEnv, app } from "@karibari/api-app";
```

Consumers of the API import the client from `@karibari/api-app/client`, which keeps the app's
runtime out of their bundle.

## Tests

```sh
bun run --cwd packages/api-app test
```

The specs run on Node. D1 is replaced by in-memory libSQL migrated from `packages/db` and
`packages/better-auth`, and R2 by an in-memory map.
