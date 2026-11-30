import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { configDefaults, defineConfig } from "vitest/config";

// Vitest reads the same wrangler.jsonc used for deploy.
// There is no separate test config, so the test bundle matches the deploy bundle.
// VRT (test/vrt/**) and E2E (test/e2e/**) are Playwright suites; keep both out of the unit run.
export default defineConfig({
  plugins: [cloudflareTest({ wrangler: { configPath: "./wrangler.jsonc" } })],
  test: {
    exclude: [...configDefaults.exclude, "test/vrt/**", "test/e2e/**"],
    // No spec imports the app, so the `/health` spec's first request loads all of it.
    // That load counts against the test timeout (measured 2026-11-30 on CI: 10-60 s per Worker).
    testTimeout: 120_000,
    silent: "passed-only",
  },
});
