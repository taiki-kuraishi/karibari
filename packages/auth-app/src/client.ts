import { hc } from "hono/client";

// Type-only, so the server's runtime never enters a client bundle.
import type { app } from "./server";

const client = hc<typeof app>("");
export type AuthApiClient = typeof client;

/** Creates a typed RPC client for the auth API. */
export const createAuthApiClient = (...args: Parameters<typeof hc>): AuthApiClient =>
  hc<typeof app>(...args);
