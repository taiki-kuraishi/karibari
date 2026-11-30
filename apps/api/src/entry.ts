import { type ApiEnv, app } from "@karibari/api-app";

export default {
  // `satisfies` checks the wrangler.jsonc bindings against the env the app reads:
  // `app.fetch` alone would accept `{}`.
  fetch: async (request, env, ctx) => await app.fetch(request, env satisfies ApiEnv, ctx),
} satisfies ExportedHandler<Cloudflare.Env>;
