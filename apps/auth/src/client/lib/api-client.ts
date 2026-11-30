// Type-only import: the server module must not enter the client bundle.
import type { app } from "@karibari/auth-app";

import { hc } from "hono/client";

export const apiClient = hc<typeof app>("/");
