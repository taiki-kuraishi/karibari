import { hc } from "hono/client";

// Type-only, so the server's runtime never enters a client bundle.
import type { app } from "./server";

export const createAuthApiClient = (...args: Parameters<typeof hc>) => hc<typeof app>(...args);
