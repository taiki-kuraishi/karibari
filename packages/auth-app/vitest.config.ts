import { defineConfig } from "vitest/config";

// The app reads no Workers runtime API, so the specs run on Node without Miniflare.
// D1 is swapped for in-memory libSQL and the Secrets Store for test values
// (see `test/helpers/test-env.ts`).
export default defineConfig({
  test: {
    silent: "passed-only",
  },
});
