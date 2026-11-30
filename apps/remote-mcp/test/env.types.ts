import type { RemoteMcpEnv } from "@karibari/remote-mcp-app";

// Compile-time only: compares the hand-written `RemoteMcpEnv` with the generated `Cloudflare.Env`.
// KV and the Secrets Store are hand-written as the surface the app uses.
// Assignability is therefore checked from the generated side only.
// Binding names are compared both ways, so an added or removed binding fails `tsc`.
export const generatedBindingNamesCovered: keyof Cloudflare.Env extends keyof RemoteMcpEnv
  ? true
  : false = true;
export const handwrittenBindingNamesCovered: keyof RemoteMcpEnv extends keyof Cloudflare.Env
  ? true
  : false = true;
export const generatedEnvCoversRemoteMcpEnv: Cloudflare.Env extends RemoteMcpEnv ? true : false =
  true;
