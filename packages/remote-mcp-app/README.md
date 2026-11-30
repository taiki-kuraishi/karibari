# @karibari/remote-mcp-app

The Hono app behind the remote MCP Worker (`apps/remote-mcp`): the protected `/mcp` endpoint
that MCP clients call with an auth-issued bearer token. It reads no Cloudflare runtime API, so
the Worker only mounts it.

## Responsibilities

- In: `/mcp` (bearer and DPoP verification through `@better-auth/mcp`, the RFC 8693 token
  exchange for an api-audience token, one MCP server per request),
  `/.well-known/oauth-protected-resource/mcp`, `/health`, and the env type the app reads
  (`RemoteMcpEnv`).
- Out: Worker configuration and bindings (`apps/remote-mcp`), the MCP tools and their api calls
  (`@karibari/mcp`), issuing tokens (`@karibari/auth-app`).

## Usage

```ts
import { type RemoteMcpEnv, app } from "@karibari/remote-mcp-app";
```

## Tests

```sh
bun run --cwd packages/remote-mcp-app test
```

The specs run on Node. KV is a stub (no spec sends a DPoP proof), the Secrets Store a fixed test
value, and auth and the api a mocked `fetch`.
