import type { ApiEnv } from "@karibari/api-app";

// Compile-time only: compares the hand-written `ApiEnv` with the generated `Cloudflare.Env`.
// R2 is hand-written as the surface the app uses, so assignability runs from the generated side.
// Binding names are compared both ways, so an added or removed binding fails `tsc`.
export const generatedBindingNamesCovered: keyof Cloudflare.Env extends keyof ApiEnv
  ? true
  : false = true;
export const handwrittenBindingNamesCovered: keyof ApiEnv extends keyof Cloudflare.Env
  ? true
  : false = true;
export const generatedEnvCoversApiEnv: Cloudflare.Env extends ApiEnv ? true : false = true;
