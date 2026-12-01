import type { AuthEnv } from "@karibari/auth-app";

// Compile-time only: compares the hand-written `AuthEnv` with the generated `Cloudflare.Env`.
// The Secrets Store is hand-written as the surface the app uses.
// Assignability is therefore checked from the generated side only.
// Binding names are compared both ways, so an added or removed binding fails `tsc`.
export const generatedBindingNamesCovered: keyof Cloudflare.Env extends keyof AuthEnv
  ? true
  : false = true;
export const handwrittenBindingNamesCovered: keyof AuthEnv extends keyof Cloudflare.Env
  ? true
  : false = true;
export const generatedEnvCoversAuthEnv: Cloudflare.Env extends AuthEnv ? true : false = true;
