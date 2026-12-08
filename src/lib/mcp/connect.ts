/**
 * The address of the MCP endpoint and how each client is pointed at it. The
 * `/agents` page prints these and `connect.test.ts` checks them, so a command
 * shown to a visitor cannot drift from the address the site serves.
 *
 * Every step and snippet below was read in the vendor's own documentation on
 * `CONNECT_CHECKED_ON`; `sources` are the pages it came from. Menus change:
 * when rechecking, reread each source and change only what it says. Do not add
 * a client from memory.
 *
 * Relative imports only, so tests load this file without the bundler.
 */
import { absoluteUrl } from "../../site.config";

/** The route in `src/app/mcp/route.ts`. */
export const MCP_PATH = "/mcp";
export const MCP_URL = absoluteUrl(MCP_PATH);
/** The name the snippets give the server in a client's list. */
export const SERVER_KEY = "lawyercr";
/** ISO date the vendor instructions below were last read. */
export const CONNECT_CHECKED_ON = "2026-12-08";

export type Snippet = {
  /** What it is, in a few words: shown above the block. */
  label: string;
  /** Text to copy, exactly as it should be pasted. Straight quotes, plain hyphens. */
  text: string;
};

export type ConnectGuide = {
  id: string;
  name: string;
  /** Who can do this, as the vendor states it. */
  availability?: string;
  steps?: string[];
  snippets?: Snippet[];
  /** Every vendor page a step or snippet was read on. */
  sources: { label: string; url: string }[];
};

const json = (value: unknown) => JSON.stringify(value, null, 2);

export const connectGuides: ConnectGuide[] = [
  {
    id: "claude",
    name: "Claude",
    availability:
      "Anthropic says custom connectors are available on Claude, Cowork and Claude Desktop for the Free, Pro, Max, Ultra, Team and Enterprise plans, and that a Free account can add one. On Team and Enterprise an owner adds it first, under Organization settings, then Connectors.",
    steps: [
      "Go to Customize, then Connectors.",
      "Click “+ Add”, then “Add custom connector”.",
      "Paste the address above and click “Continue”.",
      "Check the name. Under Sign-in method choose “No sign-in”.",
      "Click “Add”.",
      "In a chat, open the “+” button, then “Connectors”, and switch it on.",
    ],
    sources: [
      {
        label: "Anthropic: Get started with custom connectors using remote MCP",
        url: "https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp",
      },
    ],
  },
  {
    id: "claude-code",
    name: "Claude Code",
    snippets: [
      { label: "Run in a terminal", text: `claude mcp add --transport http ${SERVER_KEY} ${MCP_URL}` },
      { label: "Check that it connected", text: "claude mcp list" },
    ],
    sources: [{ label: "Claude Code: Connect to tools via MCP", url: "https://code.claude.com/docs/en/mcp" }],
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    availability:
      "OpenAI says custom MCP servers are available to ChatGPT Business, Enterprise and Edu customers, on the web. In a Business workspace only admins and owners can add one.",
    steps: [
      "Go to Plugins.",
      "Select the plus button, then “Add custom MCP server”.",
      "Enter a name.",
      "Under Connection, enter the address above.",
      "For authentication, choose “No authentication”.",
      "Tick “I understand and want to continue”.",
      "Select “Create as a plugin”.",
    ],
    sources: [
      {
        label: "OpenAI Help Center: Connecting custom MCP servers in ChatGPT",
        url: "https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt",
      },
      // The authentication options, "No authentication" among them, are listed on this one.
      {
        label: "OpenAI developers: Add custom MCP server",
        url: "https://developers.openai.com/api/docs/guides/custom-mcp-server",
      },
    ],
  },
  {
    id: "vs-code",
    name: "VS Code with GitHub Copilot",
    steps: [
      "Open the Command Palette and run “MCP: Add Server”.",
      "Choose “HTTP (HTTP or Server-Sent Events)” and enter the address above.",
      `Enter a server ID, such as ${SERVER_KEY}.`,
      "Select “Global”, then “Copilot Global”.",
    ],
    snippets: [
      {
        label: "Or put this in .mcp.json at the root of a workspace",
        text: json({ mcpServers: { [SERVER_KEY]: { type: "http", url: MCP_URL, tools: ["*"] } } }),
      },
    ],
    sources: [
      // The steps.
      {
        label: "Visual Studio Code: Add and use MCP servers in VS Code",
        url: "https://code.visualstudio.com/docs/agent-customization/mcp-servers",
      },
      // The file.
      {
        label: "Visual Studio Code: MCP configuration reference",
        url: "https://code.visualstudio.com/docs/agents/reference/mcp-configuration",
      },
    ],
  },
  {
    id: "cursor",
    name: "Cursor and Grok Build",
    availability:
      "Cursor’s documentation address now opens Grok Build’s documentation, and this file is what that page describes.",
    snippets: [
      {
        label: "Put this in .cursor/mcp.json in a project, or in ~/.cursor/mcp.json for every project",
        text: json({ mcpServers: { [SERVER_KEY]: { url: MCP_URL } } }),
      },
    ],
    sources: [{ label: "Grok Build: Model Context Protocol", url: "https://docs.grok.com/build/agents-window/mcp" }],
  },
  {
    id: "gemini-cli",
    name: "Gemini CLI",
    snippets: [
      { label: "Run in a terminal", text: `gemini mcp add --transport http ${SERVER_KEY} ${MCP_URL}` },
      {
        label: "Or add this to settings.json",
        text: json({ mcpServers: { [SERVER_KEY]: { httpUrl: MCP_URL } } }),
      },
    ],
    sources: [
      {
        label: "Gemini CLI: MCP servers with Gemini CLI",
        url: "https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md",
      },
    ],
  },
];

/** For a client that is not listed: what it needs to be told. */
export const connectFacts = [
  { label: "Address", value: MCP_URL },
  { label: "Transport", value: "Streamable HTTP" },
  { label: "Sign-in", value: "None. No account, no key." },
  { label: "Access", value: "Read-only" },
];

/** The official inspector, for looking at what the server offers without an AI model. */
export const inspectorCommand = `npx @modelcontextprotocol/inspector --cli ${MCP_URL} --transport http --method tools/list`;

/** Everything on the page that a visitor copies, for the tests. */
export function copiedTexts(): string[] {
  return [
    MCP_URL,
    inspectorCommand,
    ...connectGuides.flatMap((guide) => (guide.snippets ?? []).map((snippet) => snippet.text)),
  ];
}
