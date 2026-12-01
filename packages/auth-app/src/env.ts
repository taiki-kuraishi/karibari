import type { D1Database } from "@cloudflare/workers-types";

// The Secrets Store is typed by the surface the app uses.
// The package therefore never reads the Workers globals.
// The mounting Worker checks it against the generated bindings in `test/env.types.ts`.
interface Secret {
  get: () => Promise<string>;
}

export interface AuthEnv {
  BETTER_AUTH_SECRET: Secret;
  BETTER_AUTH_URL: string;
  DB: D1Database;
  GITHUB_CLIENT_ID: Secret;
  GITHUB_CLIENT_SECRET: Secret;
  TOKEN_EXCHANGE_CLIENT_IDS: string;
}
