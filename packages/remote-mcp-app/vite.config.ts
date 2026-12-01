import { defineConfig } from "vite-plus";

// Narrowed like packages/mcp: no test or config here reads a file through fs.
// See the comments in packages/mcp/vite.config.ts.
export default defineConfig({
  run: {
    tasks: {
      test: {
        command: "vitest run $TEST_AFFECTED_ARGS",
        cache: {
          env: ["TEST_AFFECTED_ARGS"],
          input: [{ auto: true }, "!node_modules/.vite/vitest/**"],
          output: [],
        },
      },
    },
  },
});
