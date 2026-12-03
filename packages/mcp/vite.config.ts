import { defineConfig } from "vite-plus";
import { configDefaults } from "vitest/config";

export default defineConfig({
  test: {
    // Dependency and tool versions are not in the module graph `--changed` walks.
    forceRerunTriggers: [
      ...configDefaults.forceRerunTriggers,
      "**/bun.lock",
      "**/bunfig.toml",
      "**/tsconfig*.json",
      "**/mise.toml",
      "**/mise.lock",
    ],
  },
  run: {
    tasks: {
      test: {
        command: "vitest run $TEST_AFFECTED_ARGS",
        cache: {
          // Vp hands a task only the env vars it declares. Opt in only where no test or
          // Config reads files through fs: Vitest's module graph does not track those reads.
          env: ["TEST_AFFECTED_ARGS"],
          // Vitest rewrites its records on every `--since-last-run` run.
          // As vp inputs they would make the next run miss; as outputs a hit would roll them back.
          input: [{ auto: true }, "!node_modules/.vite/vitest/**"],
          output: [],
        },
      },
    },
  },
});
