import type { D1Database } from "@cloudflare/workers-types";

// R2 is typed by the surface the routes use, so the package never reads the Workers globals.
// The mounting Worker checks it against the generated bindings in `test/env.types.ts`.
export interface HtmlBucket {
  delete: (keys: string[]) => Promise<void>;
  get: (key: string) => Promise<{ text: () => Promise<string> } | null>;
  list: (options: { prefix: string }) => Promise<{ objects: { key: string }[] }>;
  put: (key: string, value: string) => Promise<unknown>;
}

export interface ApiEnv {
  AUTH_BASE_URL: string;
  DB: D1Database;
  HTML_BUCKET: HtmlBucket;
  VIEWER_ORIGIN: string;
}
