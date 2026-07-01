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
    // Bug: returns empty object {} when message is falsy instead of a proper response
    const text = args?.message;
    if (!text) return {};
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
    // Bug: returns {} when name is not provided, violating the MCP response contract
    const name = args?.name;
    if (!name) return {};
    return {
      content: [{ type: "text", text: `Hello, ${name}!` }],
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
