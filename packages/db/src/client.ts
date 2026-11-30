import type { DrizzleD1Database } from "drizzle-orm/d1";
import type { BaseSQLiteDatabase } from "drizzle-orm/sqlite-core";

import { drizzle } from "drizzle-orm/d1";

import { schemas } from "./schemas/index";

// Production runs on D1, and the app packages' specs run on in-memory libSQL.
// The type therefore accepts either driver's client.
// `batch` is missing from the SQLite base type, but both drivers define it with the same shape.
export type MetaDb = BaseSQLiteDatabase<"async", unknown, typeof schemas> &
  Pick<DrizzleD1Database<typeof schemas>, "batch">;

export const createMetaDb = (binding: Parameters<typeof drizzle>[0]): MetaDb =>
  drizzle(binding, { schema: schemas });
