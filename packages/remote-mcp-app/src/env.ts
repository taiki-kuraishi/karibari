// KV and the Secrets Store are typed by the surface the app uses.
// The package therefore never reads the Workers globals.
// The mounting Worker checks them against the generated bindings in `test/env.types.ts`.
export interface DpopReplayKv {
  get: (key: string) => Promise<string | null>;
  put: (key: string, value: string, options: { expirationTtl: number }) => Promise<void>;
}

export interface RemoteMcpEnv {
  API_BASE_URL: string;
  AUTH_TOKEN_URL: string;
  DPOP_REPLAY: DpopReplayKv;
  MCP_CLIENT_ID: string;
  MCP_CLIENT_SECRET: { get: () => Promise<string> };
}
