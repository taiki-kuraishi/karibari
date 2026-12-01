import { type AuthEnv, app } from "@karibari/auth-app";

export default {
  // `satisfies` checks the wrangler.jsonc bindings against the env the app reads:
  // `app.fetch` alone would accept `{}`.
  fetch: async (request, env, ctx) => await app.fetch(request, env satisfies AuthEnv, ctx),
} satisfies ExportedHandler<Cloudflare.Env>;
