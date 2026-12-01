import { type RemoteMcpEnv, app } from "@karibari/remote-mcp-app";
import { z } from "zod";

// Better-auth's zod usage put zod's classic module in an import cycle.
// Esbuild's lazy init for that cycle isn't reentrancy-safe.
// A mid-init re-entry can leave `ZodCustom` unset.
// `@modelcontextprotocol/sdk` then crashes its top-level `z.custom(...)` with
// "Class2 is not a constructor" (measured 2026-09-15: wrangler 4.127.1,
// Esbuild 0.28.1, zod 4.6.2).
// This forces that init to finish, uninterrupted, before anything re-enters it.
void z.string();

export default {
  // `satisfies` checks the wrangler.jsonc bindings against the env the app reads:
  // `app.fetch` alone would accept `{}`.
  fetch: async (request, env, ctx) => await app.fetch(request, env satisfies RemoteMcpEnv, ctx),
} satisfies ExportedHandler<Cloudflare.Env>;
