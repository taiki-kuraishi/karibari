import { expect, test } from "vitest";

import { fetchApp } from "./helpers/test-env";

test("POST /mcp without a bearer token is 401 with a WWW-Authenticate challenge", async () => {
  // Arrange

  // Act
  const response = await fetchApp(new Request("http://remote-mcp/mcp", { method: "POST" }));

  // Assert
  expect(response.status).toBe(401);
  expect(response.headers.get("WWW-Authenticate")).toContain("Bearer");
});
