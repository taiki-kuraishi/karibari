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
          // `mise run test:affected` (`--cache --since-last-run`) and CI (`--changed`) narrow the
          // Run here. Vp hands a task only the env vars it declares; without this line every
          // Test runs. Declare it only where no test or config reads a file through fs: Vitest
          // Follows the module graph alone, so a changed fixture selects no tests.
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
