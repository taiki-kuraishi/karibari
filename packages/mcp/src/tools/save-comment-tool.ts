import { createApiClient } from "@karibari/api-app/client";
import { z } from "zod";

import type { McpContext } from "../mcp-context";

import { AbstractTool } from "./abstract-tool";

const inputSchema = {
  body: z.string().describe("The comment text."),
  projectId: z.string().describe("The target project id."),
  screenId: z
    .string()
    .describe("The screen id returned by list_screens; target is resolved in it."),
  target: z.string().describe("An element selector within that screen's HTML."),
  versionId: z.string().describe("The version id returned by list_versions."),
};

export class SaveCommentTool extends AbstractTool {
  public readonly name = "save_comment";
  public readonly title = "Save comment";
  public readonly description =
    "Save an element-level comment on a version. Use this forコメント保存.";
  public readonly inputSchema = inputSchema;

  private readonly context: McpContext;

  public constructor(context: McpContext) {
    super();
    this.context = context;
  }

  protected async execute(args: z.infer<z.ZodObject<typeof inputSchema>>): Promise<string> {
    const client = createApiClient(this.context.apiBaseUrl);
    const versionComments = client.api.projects[":project_id"].versions[":version_id"].comments;
    const response = await versionComments.$post(
      {
        json: { body: args.body, screen_id: args.screenId, target: args.target },
        param: { project_id: args.projectId, version_id: args.versionId },
      },
      { headers: { authorization: `Bearer ${this.context.token}` } },
    );
    if (!response.ok) {
      throw new Error(`API responded with ${response.status}`);
    }

    return JSON.stringify(await response.json());
  }
}
