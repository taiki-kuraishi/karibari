import type { BetterAuth } from "@karibari/better-auth";
import type { MiddlewareHandler } from "hono";

import { createAuthDatabase, createBetterAuth } from "@karibari/better-auth";

import type { AuthEnv } from "../env";

export interface HonoEnv {
  Bindings: AuthEnv & {
    auth: BetterAuth;
    authDatabase: ReturnType<typeof createAuthDatabase>;
  };
}

export const injectDependenciesMiddleware: MiddlewareHandler<HonoEnv> = async (c, next) => {
  const auth = createBetterAuth({
    // `better-auth` 1.7.3 takes the router prefix from `baseURL`'s resolved pathname.
    // An empty `basePath` therefore leaves every route at "/" and the `/api/auth/*` mount 404s.
    basePath: "/api/auth",
    baseURL: c.env.BETTER_AUTH_URL,
    database: c.env.authDatabase ?? createAuthDatabase(c.env.DB),
    tokenExchangeClientIds: c.env.TOKEN_EXCHANGE_CLIENT_IDS.split(",")
      .map((id) => id.trim())
      .filter((id) => id !== ""),
    secret: await c.env.BETTER_AUTH_SECRET.get(),
    // GitHub OAuth credentials come from Secrets Store (see wrangler.jsonc).
    socialProviders: {
      github: {
        clientId: await c.env.GITHUB_CLIENT_ID.get(),
        clientSecret: await c.env.GITHUB_CLIENT_SECRET.get(),
        // Set here, not in auth.ts: `createBetterAuth` merges shallowly, so the override's
        // `socialProviders` replaces auth.ts's. The picker stops GitHub reusing the browser's account.
        prompt: "select_account",
      },
    },
  });
  Object.assign(c.env, { auth });

  return next();
};
