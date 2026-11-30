import { defineConfig } from "vite-plus";

export default defineConfig({
  run: {
    tasks: {
      test: {
        command: "vitest run $TEST_AFFECTED_ARGS",
        cache: {
          // `mise run test:affected` and CI narrow the run with `--cache --since-last-run` here.
          // Vp hands a task only the env vars it declares; without this line every test runs.
          // Declare it only where no test or config reads a file through fs.
          // Vitest records the module graph alone, so a changed fixture selects no tests.
          env: ["TEST_AFFECTED_ARGS"],
          // Vitest rewrites its records on every narrowed run.
          // As vp inputs they would make the next run miss; as outputs a hit would roll them back.
          input: [{ auto: true }, "!node_modules/.vite/vitest/**"],
          output: [],
        },
      },
    },
  },
});
