import { defineConfig } from "vitest/config";

// The app reads no Workers runtime API, so the specs run on Node without Miniflare.
// D1 is swapped for in-memory libSQL and R2 for a map (see `test/helpers/test-env.ts`).
export default defineConfig({
  test: {
    silent: "passed-only",
  },
});
