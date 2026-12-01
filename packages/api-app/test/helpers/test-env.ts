import { schemas } from "@karibari/db";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";
import path from "node:path";

import type { ApiEnv, HtmlBucket } from "../../src/env";
import type { HonoEnv } from "../../src/server";

import { app } from "../../src/server";

const migrationsFolder = (workspace: string) =>
  path.join(import.meta.dirname, `../../../${workspace}/src/migrations`);

// In-memory libSQL with the migrations production D1 runs.
// Vitest re-evaluates this module per spec file, so each file gets its own databases.
// Within a file the specs keep their rows apart by id, as they did on D1.
const metaClient = createClient({ url: ":memory:" });
export const db = drizzle(metaClient, { schema: schemas });
await migrate(db, { migrationsFolder: migrationsFolder("db") });
// D1 enforces foreign keys (the project delete relies on `ON DELETE cascade`); SQLite does not.
await metaClient.execute("PRAGMA foreign_keys = ON");

export const authDb = drizzle(createClient({ url: ":memory:" }));
await migrate(authDb, { migrationsFolder: migrationsFolder("better-auth") });

class MemoryHtmlBucket implements HtmlBucket {
  readonly #objects = new Map<string, string>();

  public async delete(keys: string[]) {
    for (const key of keys) {
      this.#objects.delete(key);
    }
  }

  public async get(key: string) {
    const value = this.#objects.get(key);

    if (value === undefined) {
      return null;
    }

    return { text: async () => value };
  }

  public async list(options: { prefix: string }) {
    const keys = [...this.#objects.keys()].filter((key) => key.startsWith(options.prefix));

    return { objects: keys.map((key) => ({ key })) };
  }

  public async put(key: string, value: string) {
    this.#objects.set(key, value);
  }
}

// `DB` stays out: `injectMiddleware` takes the injected `db` over a client built from the binding.
export const env = {
  AUTH_BASE_URL: "https://auth.karibari.com/api/auth",
  HTML_BUCKET: new MemoryHtmlBucket(),
  VIEWER_ORIGIN: "https://app.karibari.com",
  db,
} satisfies Omit<ApiEnv, "DB"> & Pick<HonoEnv["Bindings"], "db">;

// `injectMiddleware` assigns its dependencies into the env it receives, so each request gets a copy.
export const fetchApp = async (request: Request) => await app.fetch(request, { ...env });
