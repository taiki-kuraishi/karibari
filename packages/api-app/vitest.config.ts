import { defineConfig } from "vitest/config";

// The app reads no Workers runtime API, so the specs run on Node without Miniflare.
export default defineConfig({
  test: {
    silent: "passed-only",
  },
});
