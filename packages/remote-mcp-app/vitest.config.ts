import { configDefaults, defineConfig } from "vitest/config";

// The app reads no Workers runtime API, so the specs run on Node without Miniflare.
// KV, the Secrets Store and the network are swapped in the specs.
export default defineConfig({
  test: {
    silent: "passed-only",
    // Dependency and tool versions are not in the module graph CI's `--changed` walks.
    forceRerunTriggers: [
      ...configDefaults.forceRerunTriggers,
      "**/bun.lock",
      "**/bunfig.toml",
      "**/tsconfig*.json",
      "**/mise.toml",
      "**/mise.lock",
    ],
  },
});
