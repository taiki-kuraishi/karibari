import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { authSchema } from "@karibari/better-auth";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";
import path from "node:path";

import type { AuthEnv } from "../../src/env";
import type { HonoEnv } from "../../src/middlewares/dependency-injection";

import { app } from "../../src/server";

// In-memory libSQL with the migrations production D1 runs.
// Vitest re-evaluates this module per spec file, so each file gets its own database.
const authDb = drizzle(createClient({ url: ":memory:" }));
await migrate(authDb, {
  migrationsFolder: path.join(import.meta.dirname, "../../../better-auth/src/migrations"),
});

const secret = (value: string) => ({ get: async () => value });

// The vars come from wrangler.jsonc and the secrets are test values.
// `DB` stays out: `injectDependenciesMiddleware` takes the injected `authDatabase` over the binding.
export const env = {
  BETTER_AUTH_SECRET: secret("karibari-test-secret-at-least-thirty-two-characters"),
  BETTER_AUTH_URL: "https://auth.karibari.com",
  GITHUB_CLIENT_ID: secret("test-github-client-id"),
  GITHUB_CLIENT_SECRET: secret("test-github-client-secret"),
  TOKEN_EXCHANGE_CLIENT_IDS: "NLCotKeGOtpehePjHKlVgoCMiKrTRGar",
  authDatabase: drizzleAdapter(authDb, { provider: "sqlite", schema: authSchema }),
} satisfies Omit<AuthEnv, "DB"> & Pick<HonoEnv["Bindings"], "authDatabase">;

// The middleware assigns `auth` into the env it receives, so each request gets a copy.
export const fetchApp = async (request: Request) => await app.fetch(request, { ...env });
