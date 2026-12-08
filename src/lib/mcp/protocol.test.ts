import { describe, expect, it } from "vitest";
import { DELETE, GET, OPTIONS, POST } from "../../app/mcp/route";
import { firms } from "../../data/firms";
import { siteConfig } from "../../site.config";
import {
  LEGACY_VERSIONS,
  MODERN_VERSION,
  SUPPORTED_VERSIONS,
  decodeHeaderValue,
  handlePost,
  instructions,
  serverInfo,
  type McpHeaders,
  type Reply,
} from "./protocol";
import { createTools } from "./tools";

type Body = {
  jsonrpc: string;
  id?: string | number;
  result?: Record<string, unknown>;
  error?: { code: number; message: string; data?: Record<string, unknown> };
};
const body = (reply: Reply) => reply.body as Body;
const toolNames = createTools().definitions.map((tool) => tool.name);

const SERVER_INFO_KEY = "io.modelcontextprotocol/serverInfo";

/** A request as a 2026-07-28 client sends it, with its headers. */
function modern(method: string, params: Record<string, unknown> = {}, change: Partial<McpHeaders> = {}) {
  const message = {
    jsonrpc: "2.0",
    id: 7,
    method,
    params: {
      ...params,
      _meta: {
        "io.modelcontextprotocol/protocolVersion": MODERN_VERSION,
        "io.modelcontextprotocol/clientInfo": { name: "test", version: "1" },
        "io.modelcontextprotocol/clientCapabilities": {},
      },
    },
  };
  const headers: McpHeaders = {
    protocolVersion: MODERN_VERSION,
    method,
    ...(typeof params.name === "string" ? { name: params.name } : {}),
    ...change,
  };
  return handlePost(message, headers);
}

/** A request as a handshake-era client sends it. */
const legacy = (method: string, params?: unknown, headers: McpHeaders = { protocolVersion: "2025-11-25" }) =>
  handlePost({ jsonrpc: "2.0", id: "a", method, ...(params !== undefined ? { params } : {}) }, headers);

describe("a client that opens with a handshake (2025-11-25 and earlier)", () => {
  it("is answered in the version it asks for, when we speak it", () => {
    for (const version of LEGACY_VERSIONS) {
      const reply = legacy("initialize", { protocolVersion: version, capabilities: {}, clientInfo: { name: "c", version: "1" } }, {});
      expect(reply.status).toBe(200);
      expect(body(reply)).toEqual({
        jsonrpc: "2.0",
        id: "a",
        result: {
          protocolVersion: version,
          capabilities: { tools: { listChanged: false } },
          serverInfo,
          instructions,
        },
      });
    }
  });

  it("is offered the newest handshake version when it asks for one we do not speak", () => {
    for (const asked of ["2024-10-07", "2031-01-01", MODERN_VERSION, undefined, 5]) {
      const reply = legacy("initialize", { protocolVersion: asked, capabilities: {} }, {});
      expect(body(reply).result!.protocolVersion).toBe(LEGACY_VERSIONS[0]);
    }
  });

  it("gets 202 and no body for the notification that follows, and for any other", () => {
    expect(handlePost({ jsonrpc: "2.0", method: "notifications/initialized" }, {})).toEqual({ status: 202 });
    expect(handlePost({ jsonrpc: "2.0", method: "notifications/cancelled", params: { requestId: 3 } }, { protocolVersion: "2025-06-18" })).toEqual({ status: 202 });
    // A response to something this server never asked.
    expect(handlePost({ jsonrpc: "2.0", id: 1, result: {} }, {})).toEqual({ status: 202 });
  });

  it("lists the tools, each marked read-only", () => {
    for (const headers of [{}, { protocolVersion: "2025-03-26" }, { protocolVersion: "2025-11-25" }]) {
      const reply = legacy("tools/list", undefined, headers);
      expect(reply.status).toBe(200);
      const tools = body(reply).result!.tools as Record<string, unknown>[];
      expect(tools.map((tool) => tool.name)).toEqual(toolNames);
      for (const tool of tools) {
        expect(tool.annotations).toEqual({
          title: tool.title,
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: false,
        });
        expect(tool.inputSchema).toMatchObject({ type: "object" });
      }
      // A handshake-era result has none of the 2026 fields.
      expect(body(reply).result!.resultType).toBeUndefined();
    }
  });

  it("calls a tool and returns its answer as JSON text", () => {
    const reply = legacy("tools/call", { name: "search_firms", arguments: { name: "niehaus" } });
    expect(reply.status).toBe(200);
    const { content, isError } = body(reply).result as { content: { type: string; text: string }[]; isError: boolean };
    expect(isError).toBe(false);
    expect(content).toHaveLength(1);
    expect(content[0].type).toBe("text");
    expect(JSON.parse(content[0].text).firms[0].id).toBe("niehaus-abogados");
  });

  it("calls a tool that takes no arguments with none given", () => {
    for (const params of [{ name: "directory_overview" }, { name: "directory_overview", arguments: {} }, { name: "directory_overview", arguments: null }]) {
      const text = (body(legacy("tools/call", params)).result as { content: { text: string }[] }).content[0].text;
      expect(JSON.parse(text).firms_listed).toBe(firms.length);
    }
  });

  it("hands a tool's refusal to the model as a result, not as a protocol error", () => {
    const reply = legacy("tools/call", { name: "search_firms", arguments: { matter: "maritime" } });
    expect(reply.status).toBe(200);
    expect(body(reply).error).toBeUndefined();
    expect(body(reply).result).toMatchObject({ isError: true });
    expect((body(reply).result as { content: { text: string }[] }).content[0].text).toMatch(/Use one of/);
  });

  it("answers a wrong request with a protocol error", () => {
    expect(body(legacy("tools/call", { name: "drop_tables" })).error).toMatchObject({ code: -32602 });
    expect(body(legacy("tools/call", { name: "drop_tables" })).error!.message).toContain("search_firms");
    expect(body(legacy("tools/call", {})).error).toMatchObject({ code: -32602 });
    expect(body(legacy("tools/call", { name: "search_firms", arguments: "x" })).error).toMatchObject({ code: -32602 });
    for (const method of ["resources/list", "prompts/list", "logging/setLevel", "toString"]) {
      const reply = legacy(method);
      expect(reply.status).toBe(200);
      expect(body(reply)).toMatchObject({ id: "a", error: { code: -32601 } });
    }
  });

  it("answers ping", () => {
    expect(legacy("ping")).toEqual({ status: 200, body: { jsonrpc: "2.0", id: "a", result: {} } });
  });

  it("refuses a version header it does not know, naming the ones it speaks", () => {
    const reply = legacy("tools/list", undefined, { protocolVersion: "2031-01-01" });
    expect(reply.status).toBe(400);
    expect(body(reply).error).toEqual({
      code: -32022,
      message: "Unsupported protocol version",
      data: { supported: SUPPORTED_VERSIONS, requested: "2031-01-01" },
    });
  });

  it("takes a batch, which only the oldest revision allowed", () => {
    const reply = handlePost(
      [
        { jsonrpc: "2.0", method: "notifications/initialized" },
        { jsonrpc: "2.0", id: 1, method: "ping" },
        { jsonrpc: "2.0", id: 2, method: "tools/list" },
      ],
      {},
    );
    expect(reply.status).toBe(200);
    expect((reply.body as Body[]).map((item) => item.id)).toEqual([1, 2]);
    expect(handlePost([{ jsonrpc: "2.0", method: "notifications/initialized" }], {})).toEqual({ status: 202 });
    expect(handlePost([], {}).status).toBe(400);
    expect(handlePost(Array.from({ length: 21 }, (_, id) => ({ jsonrpc: "2.0", id, method: "ping" })), {}).status).toBe(400);
    expect(handlePost([{ jsonrpc: "2.0", id: 1, method: "ping" }], { protocolVersion: MODERN_VERSION }).status).toBe(400);
  });
});

describe("a client that sends everything with each request (2026-07-28)", () => {
  it("is described by server/discover", () => {
    const reply = modern("server/discover");
    expect(reply.status).toBe(200);
    expect(body(reply)).toEqual({
      jsonrpc: "2.0",
      id: 7,
      result: {
        resultType: "complete",
        supportedVersions: SUPPORTED_VERSIONS,
        capabilities: { tools: { listChanged: false } },
        instructions,
        ttlMs: 3_600_000,
        cacheScope: "public",
        _meta: { [SERVER_INFO_KEY]: serverInfo },
      },
    });
    expect(SUPPORTED_VERSIONS[0]).toBe(MODERN_VERSION);
  });

  it("lists the tools with caching hints", () => {
    const reply = modern("tools/list");
    expect(reply.status).toBe(200);
    const result = body(reply).result!;
    expect(result.resultType).toBe("complete");
    expect((result.tools as { name: string }[]).map((tool) => tool.name)).toEqual(toolNames);
    expect(result.ttlMs).toBe(3_600_000);
    expect(result.cacheScope).toBe("public");
    expect(result._meta).toEqual({ [SERVER_INFO_KEY]: serverInfo });
  });

  it("calls a tool when the name in the header matches the body", () => {
    const reply = modern("tools/call", { name: "get_firms", arguments: { ids: ["niehaus-abogados"] } });
    expect(reply.status).toBe(200);
    const result = body(reply).result as { resultType: string; isError: boolean; content: { text: string }[] };
    expect(result.resultType).toBe("complete");
    expect(result.isError).toBe(false);
    expect(JSON.parse(result.content[0].text).firms[0].name).toBe("Niehaus Abogados");
    // No caching hint on a call: only lists and discovery carry one.
    expect((result as Record<string, unknown>).ttlMs).toBeUndefined();
  });

  it("reads a tool name sent in the Base64 form", () => {
    expect(decodeHeaderValue("=?base64?U0dWc2JHOHNJT1M0bHVlVmpBPT0=?=")).toBe("SGVsbG8sIOS4lueVjA==");
    expect(decodeHeaderValue("=?base64?SGVsbG8sIOS4lueVjA==?=")).toBe("Hello, 世界");
    expect(decodeHeaderValue("search_firms")).toBe("search_firms");
    const encoded = `=?base64?${btoa("search_firms")}?=`;
    expect(modern("tools/call", { name: "search_firms", arguments: {} }, { name: encoded }).status).toBe(200);
  });

  it("returns a tool's refusal and an unknown tool with status 200", () => {
    const refused = modern("tools/call", { name: "closing_costs", arguments: { value: 1, currency: "USD" } });
    expect(refused.status).toBe(200);
    expect(body(refused).result).toMatchObject({ resultType: "complete", isError: true });
    const unknown = modern("tools/call", { name: "drop_tables", arguments: {} });
    expect(unknown.status).toBe(200);
    expect(body(unknown).error).toMatchObject({ code: -32602 });
  });

  it("rejects headers that are missing or disagree with the body: 400, HeaderMismatch", () => {
    const cases: Reply[] = [
      modern("tools/list", {}, { protocolVersion: null }),
      modern("tools/list", {}, { protocolVersion: "2025-11-25" }),
      modern("tools/list", {}, { method: null }),
      modern("tools/list", {}, { method: "tools/call" }),
      modern("tools/call", { name: "search_firms" }, { name: null }),
      modern("tools/call", { name: "search_firms" }, { name: "get_firms" }),
    ];
    for (const reply of cases) {
      expect(reply.status).toBe(400);
      expect(body(reply)).toMatchObject({ id: 7, error: { code: -32020 } });
      expect(body(reply).error!.message).toMatch(/^Header mismatch: /);
    }
  });

  it("rejects a request without the required _meta: 400, invalid params", () => {
    const bare = handlePost({ jsonrpc: "2.0", id: 1, method: "tools/list" }, { protocolVersion: MODERN_VERSION, method: "tools/list" });
    expect(bare.status).toBe(400);
    expect(body(bare).error!.code).toBe(-32602);
    const noCapabilities = handlePost(
      { jsonrpc: "2.0", id: 1, method: "tools/list", params: { _meta: { "io.modelcontextprotocol/protocolVersion": MODERN_VERSION } } },
      { protocolVersion: MODERN_VERSION, method: "tools/list" },
    );
    expect(noCapabilities.status).toBe(400);
    expect(body(noCapabilities).error!.code).toBe(-32602);
    // A probe with no headers at all is still told which versions are spoken.
    const probe = handlePost({ jsonrpc: "2.0", id: 1, method: "server/discover" }, {});
    expect(probe.status).toBe(400);
    expect(body(probe).error!.message).toContain(SUPPORTED_VERSIONS.join(", "));
  });

  it("rejects a version it does not speak, naming the ones it does: 400", () => {
    const message = {
      jsonrpc: "2.0",
      id: 9,
      method: "tools/list",
      params: { _meta: { "io.modelcontextprotocol/protocolVersion": "2027-03-01", "io.modelcontextprotocol/clientCapabilities": {} } },
    };
    const reply = handlePost(message, { protocolVersion: "2027-03-01", method: "tools/list" });
    expect(reply.status).toBe(400);
    expect(body(reply)).toEqual({
      jsonrpc: "2.0",
      id: 9,
      error: {
        code: -32022,
        message: "Unsupported protocol version",
        data: { supported: SUPPORTED_VERSIONS, requested: "2027-03-01" },
      },
    });
  });

  it("answers a method it does not have with 404 and a JSON-RPC error", () => {
    for (const method of ["initialize", "ping", "resources/list", "subscriptions/listen"]) {
      const reply = modern(method);
      expect(reply.status).toBe(404);
      expect(body(reply)).toMatchObject({ id: 7, error: { code: -32601 } });
    }
  });
});

describe("a message that is not one", () => {
  it("is refused with 400", () => {
    expect(handlePost(undefined, {})).toMatchObject({ status: 400, body: { error: { code: -32700 } } });
    for (const junk of [null, 5, "ping", {}, { jsonrpc: "1.0", id: 1, method: "ping" }, { jsonrpc: "2.0", id: 1 }, { jsonrpc: "2.0", id: null, method: "ping" }, { jsonrpc: "2.0", id: {}, method: "ping" }]) {
      const reply = handlePost(junk, {});
      expect(reply.status).toBe(400);
      expect(body(reply).error!.code).toBe(-32600);
    }
  });
});

describe("what a model is told", () => {
  it("names the site, the rules and the tools that exist", () => {
    expect(instructions).toContain(siteConfig.name);
    expect(instructions).toMatch(/not a ranking/);
    expect(instructions).toMatch(/not a recommendation/);
    for (const name of instructions.match(/\b[a-z]+_[a-z_]+\b/g) ?? []) expect(toolNames).toContain(name);
    expect(serverInfo.websiteUrl).toBe(`${siteConfig.url}/agents`);
  });
});

describe("the endpoint", () => {
  const url = `${siteConfig.url}/mcp`;
  const post = (payload: string, headers: Record<string, string> = {}) =>
    POST(new Request(url, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: payload }));

  it("answers a POST with JSON that any origin may read and nothing may cache", async () => {
    const response = await post(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {} } }), {
      Origin: "https://some-client.example",
    });
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("application/json; charset=utf-8");
    expect(response.headers.get("access-control-allow-origin")).toBe("*");
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(response.headers.get("mcp-session-id")).toBeNull();
    expect((await response.json()).result.protocolVersion).toBe("2025-06-18");
  });

  it("reads the MCP headers of a 2026-07-28 request", async () => {
    const message = {
      jsonrpc: "2.0",
      id: 2,
      method: "tools/call",
      params: {
        name: "list_guides",
        arguments: {},
        _meta: { "io.modelcontextprotocol/protocolVersion": MODERN_VERSION, "io.modelcontextprotocol/clientCapabilities": {} },
      },
    };
    const good = await post(JSON.stringify(message), { "MCP-Protocol-Version": MODERN_VERSION, "Mcp-Method": "tools/call", "Mcp-Name": "list_guides" });
    expect(good.status).toBe(200);
    expect((await good.json()).result.resultType).toBe("complete");
    const bad = await post(JSON.stringify(message), { "MCP-Protocol-Version": MODERN_VERSION, "Mcp-Method": "tools/call" });
    expect(bad.status).toBe(400);
    expect((await bad.json()).error.code).toBe(-32020);
  });

  it("answers a notification with 202 and an empty body", async () => {
    const response = await post(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }));
    expect(response.status).toBe(202);
    expect(await response.text()).toBe("");
  });

  it("refuses a body that is not JSON, and one that is too large", async () => {
    const broken = await post("{not json");
    expect(broken.status).toBe(400);
    expect((await broken.json()).error.code).toBe(-32700);
    const huge = await post(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "ping", params: { pad: "x".repeat(70_000) } }));
    expect(huge.status).toBe(413);
  });

  it("answers GET and DELETE with 405 and says where the instructions are", async () => {
    for (const handler of [GET, DELETE]) {
      const response = handler(new Request(url, { headers: { Accept: "text/event-stream" } }));
      expect(response.status).toBe(405);
      expect(response.headers.get("allow")).toBe("POST, OPTIONS");
      expect((await response.json()).error.message).toContain(`${siteConfig.url}/agents`);
    }
  });

  it("answers a browser's preflight", () => {
    const response = OPTIONS(
      new Request(url, {
        method: "OPTIONS",
        headers: { Origin: "https://some-client.example", "Access-Control-Request-Method": "POST", "Access-Control-Request-Headers": "content-type,mcp-protocol-version,mcp-method,mcp-name" },
      }),
    );
    expect(response.status).toBe(204);
    expect(response.headers.get("access-control-allow-origin")).toBe("*");
    expect(response.headers.get("access-control-allow-methods")).toBe("POST, OPTIONS");
    expect(response.headers.get("access-control-allow-headers")).toBe("content-type,mcp-protocol-version,mcp-method,mcp-name");
  });
});
