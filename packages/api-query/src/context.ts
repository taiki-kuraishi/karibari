import type { ApiClient } from "@karibari/api-app/client";

import { createContext } from "react";

export const ApiContext = createContext<ApiClient | null>(null);
