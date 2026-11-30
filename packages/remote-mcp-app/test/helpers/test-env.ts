import type { RemoteMcpEnv } from "../../src/env";

import { app } from "../../src/server";

// The vars come from wrangler.jsonc and the client secret is a test value.
// No spec sends a DPoP proof, so the replay store never reaches KV.
export const env = {
  API_BASE_URL: "https://api.karibari.com",
  AUTH_TOKEN_URL: "https://auth.karibari.com/api/auth/oauth2/token",
  DPOP_REPLAY: { get: async () => null, put: async () => {} },
  MCP_CLIENT_ID: "NLCotKeGOtpehePjHKlVgoCMiKrTRGar",
  MCP_CLIENT_SECRET: { get: async () => "test-client-secret" },
} satisfies RemoteMcpEnv;

export const fetchApp = async (request: Request) => await app.fetch(request, env);
