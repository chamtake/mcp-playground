import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "mcp-playground",
  version: "1.0.0",
});

server.tool(
  "echo",
  "Echoes the input message back",
  {
    message: z.string().describe("The message to echo"),
  },
  async (args) => {
    const text = args?.message ?? "";
    if (!text) {
      return {
        content: [{ type: "text", text: "Error: message argument is required" }],
        isError: true,
      };
    }
    return {
      content: [{ type: "text", text }],
    };
  }
);

server.tool(
  "greet",
  "Greets a user by name",
  {
    name: z.string().optional().describe("The name to greet (optional)"),
  },
  async (args) => {
    const name = args?.name ?? "World";
    return {
      content: [{ type: "text", text: `Hello, ${name}!` }],
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
