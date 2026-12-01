import { Hono } from "hono";

import type { RemoteMcpEnv } from "./env";

import { healthRoute } from "./routes/health";
import { mcpRoute } from "./routes/mcp";
import { oauthProtectedResourceRoute } from "./routes/oauth-protected-resource";

export interface HonoEnv {
  Bindings: RemoteMcpEnv;
}

// Single method chain: breaking it loses Hono's RPC type inference.
export const app = new Hono<HonoEnv>()
  .route("/health", healthRoute)
  .route("/mcp", mcpRoute)
  .route("/.well-known/oauth-protected-resource/mcp", oauthProtectedResourceRoute);
