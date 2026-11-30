import { defineConfig } from "vitest/config";

// The app reads no Workers runtime API, so the specs run on Node without Miniflare.
// KV, the Secrets Store and the network are swapped in the specs.
export default defineConfig({
  test: {
    silent: "passed-only",
  },
});
