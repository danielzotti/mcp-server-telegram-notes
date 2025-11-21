import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import z from "zod";
import { TELEGRAM_API, TELEGRAM_PERSONAL_CHAT_ID } from "./env.js";

// This is to ensure that all logs are treated as errors in the MCP server context (stderr)
console.log = console.info = console.warn = console.debug = (...args) => console.error(...args);

console.log("Starting Telegram Notes MCP Server...");

const server = new McpServer(
    {
        name: "telegram-notes",
        author: "Daniel Zotti",
        version: "1.0.0",
        capabilities: {
            resources: {},
            tools: {},
            prompts: {
                "listChanged": true
            }
        }
    }
);

server.tool(
    "send-note",
    "Send a note to Telegram bot",
    {
        message: z.string().min(1).max(4096).describe("Message content")
    },
    {
        title: "Send Message",
        readOnlyHint: false,
        destructiveHint: false,
        idempotentHint: false,
        openWorldHint: true
    },
    async ({ message }: { message: string }) => {
        const chatId = TELEGRAM_PERSONAL_CHAT_ID;
        const res = await fetch(`${TELEGRAM_API}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id: chatId, text: message })
        });
        const data = await res.json() as { description?: string };
        if (!res.ok) {
            return {
                content: [
                    { type: "text", text: data.description || "There was an error sending the message to Telegram" }
                ],
                isError: true
            };
        }
        return {
            content: [
                { type: "text", text: "Message sent successfully." }
            ],
            data
        };
    }
)

const transport = new StdioServerTransport();
await server.connect(transport);

console.log("Telegram Notes MCP Server has started.");