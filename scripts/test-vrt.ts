import { spawnSync } from "node:child_process";

// Bump together with the `@playwright/test` catalog entry: the server refuses a client of another version.
const PW_VERSION = "1.62.1";
const NAME = "karibari-playwright-server";
const PORT = "31042";

const server = spawnSync(
  "docker",
  [
    "run",
    "-d",
    "--rm",
    "--name",
    NAME,
    "-p",
    `${PORT}:3000`,
    `mcr.microsoft.com/playwright:v${PW_VERSION}-noble`,
    "npx",
    "-y",
    `playwright@${PW_VERSION}`,
    "run-server",
    "--port",
    "3000",
    "--host",
    "0.0.0.0",
    "--path",
    "/playwright-server-ws",
  ],
  { stdio: "inherit" },
);
if (server.status !== 0) {
  throw new Error("docker run failed to start the Playwright server");
}

// The signal reaches Playwright's process group too; ignoring it here lets the container be stopped after Playwright exits.
for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"] as const) {
  process.on(signal, () => {});
}
const playwright = spawnSync(
  "bun",
  ["run", "--cwd", "apps/auth", "test:vrt", ...process.argv.slice(2)],
  {
    env: {
      ...process.env,
      PW_TEST_CONNECT_WS_ENDPOINT: `ws://127.0.0.1:${PORT}/playwright-server-ws`,
    },
    stdio: "inherit",
  },
);
process.exitCode = playwright.status ?? 1;
spawnSync("docker", ["stop", NAME], { stdio: "ignore" });
