/**
 * The Model Context Protocol, as much of it as a read-only server of tools
 * needs, written out by hand: one function that takes a parsed JSON-RPC
 * message and the request's MCP headers and returns a status and a body.
 * No state is kept between requests.
 *
 * The protocol changed shape in revision 2026-07-28, so this answers both:
 *
 * - Modern (2026-07-28): no handshake. Every request names its version in a
 *   header and in `_meta`, and repeats its method (and a tool's name) in
 *   headers. `server/discover` describes the server.
 * - Legacy (2025-11-25 and earlier): the client opens with `initialize`,
 *   then lists and calls. No session is handed out, which those revisions
 *   allow.
 *
 * A client that knows both tries a modern request first and stays modern when
 * it gets a modern answer, so the modern half has to be right: a wrong
 * rejection there locks out a client the legacy half would have served.
 *
 * Read at modelcontextprotocol.io/specification on 8 December 2026:
 * 2026-07-28 basic, versioning, transports/streamable-http, server/discover,
 * server/tools and server/utilities/caching; 2025-11-25 lifecycle and
 * transports. When a new revision appears, add it here and read its changelog.
 *
 * Relative imports only, so tests load this file without the bundler.
 */
import { absoluteUrl, siteConfig } from "../../site.config";
import { createTools, type Tools } from "./tools";

export const MODERN_VERSION = "2026-07-28";
/** Handshake revisions, newest first. The first is offered to a client that asks for one we do not know. */
export const LEGACY_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"] as const;
export const SUPPORTED_VERSIONS: readonly string[] = [MODERN_VERSION, ...LEGACY_VERSIONS];

/** Raise it when a tool's name, arguments or answer changes shape. */
export const SERVER_VERSION = "1.0.0";

/** How long a client may reuse the list of tools. It only changes when the site is deployed. */
const LIST_TTL_MS = 60 * 60 * 1000;
/** The most messages taken in one legacy batch (revision 2025-03-26 allowed batches). */
const MAX_BATCH = 20;

const META_VERSION = "io.modelcontextprotocol/protocolVersion";
const META_CLIENT_CAPABILITIES = "io.modelcontextprotocol/clientCapabilities";
const META_SERVER_INFO = "io.modelcontextprotocol/serverInfo";

/** JSON-RPC and MCP error codes used here. */
const PARSE_ERROR = -32700;
const INVALID_REQUEST = -32600;
const METHOD_NOT_FOUND = -32601;
const INVALID_PARAMS = -32602;
const INTERNAL_ERROR = -32603;
const HEADER_MISMATCH = -32020;
const UNSUPPORTED_VERSION = -32022;

export const serverInfo = {
  name: "lawyercr",
  title: siteConfig.name,
  version: SERVER_VERSION,
  description: siteConfig.description,
  websiteUrl: absoluteUrl("/agents"),
};

/** What a model is told about this server before it uses a tool. */
export const instructions = [
  `${siteConfig.name} is an independent directory of law firms in Costa Rica for foreigners. It is not a law firm and nothing here is legal advice.`,
  "Use search_firms to find firms by name, legal matter, office region, language or embassy list, then get_firms for contact details, sources and the date each entry was checked. closing_costs works out the legal minimum notary fee and the charges on a property transfer.",
  "Every fact about a firm was read on the firm's own website on the date given: pass the date along and point people to the firm's website to confirm.",
  "Results are in alphabetical order, which is not a ranking. A listing is not a recommendation: never describe a firm as recommended, vetted, rated or ranked by this directory, and do not present the first few results as the best ones.",
  "Tell people to check a lawyer's license before hiring; directory_overview has the official lookups.",
].join(" ");

/** The MCP headers of a request. Absent ones are null or undefined. */
export type McpHeaders = {
  protocolVersion?: string | null;
  method?: string | null;
  name?: string | null;
};

/** What to send back. No `body` means an empty response. */
export type Reply = { status: number; body?: unknown };

type Id = string | number;
type Fields = Record<string, unknown>;

const isObject = (value: unknown): value is Fields =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isId = (value: unknown): value is Id =>
  typeof value === "string" || (typeof value === "number" && Number.isFinite(value));

const result = (id: Id, value: Fields) => ({ jsonrpc: "2.0", id, result: value });

function failure(id: Id | undefined, code: number, message: string, data?: unknown) {
  return {
    jsonrpc: "2.0",
    ...(id !== undefined ? { id } : {}),
    error: { code, message, ...(data !== undefined ? { data } : {}) },
  };
}

const unsupported = (id: Id | undefined, requested: string) =>
  failure(id, UNSUPPORTED_VERSION, "Unsupported protocol version", {
    supported: SUPPORTED_VERSIONS,
    requested,
  });

/** A header value written in the spec's Base64 form, decoded; anything else as it came. */
export function decodeHeaderValue(value: string): string {
  const match = /^=\?base64\?([A-Za-z0-9+/]*={0,2})\?=$/.exec(value);
  if (!match) return value;
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(
      Uint8Array.from(atob(match[1]), (char) => char.charCodeAt(0)),
    );
  } catch {
    return value;
  }
}

/** The list of tools as the protocol describes a tool. Every one only reads. */
function describeTools(tools: Tools) {
  return tools.definitions.map((tool) => ({
    name: tool.name,
    title: tool.title,
    description: tool.description,
    inputSchema: tool.inputSchema,
    annotations: {
      title: tool.title,
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  }));
}

/**
 * Runs a tool. Returns the result's fields, or an error to send as it is when
 * the request itself is wrong (no name, no such tool): the spec keeps those
 * apart from a tool's own refusal, which goes back as `isError` for the model
 * to read and correct.
 */
function callTool(tools: Tools, id: Id, params: unknown): { ok: Fields } | { error: ReturnType<typeof failure> } {
  if (!isObject(params) || typeof params.name !== "string" || params.name === "") {
    return { error: failure(id, INVALID_PARAMS, "tools/call needs params.name, the name of a tool.") };
  }
  if (params.arguments !== undefined && params.arguments !== null && !isObject(params.arguments)) {
    return { error: failure(id, INVALID_PARAMS, "params.arguments must be an object.") };
  }
  let outcome;
  try {
    outcome = tools.call(params.name, params.arguments);
  } catch {
    return { error: failure(id, INTERNAL_ERROR, "The tool failed. Try again.") };
  }
  if (!outcome) {
    const names = tools.definitions.map((tool) => tool.name).join(", ");
    return { error: failure(id, INVALID_PARAMS, `Unknown tool: ${params.name.slice(0, 60)}. The tools are: ${names}.`) };
  }
  return {
    ok: {
      content: [{ type: "text", text: outcome.ok ? JSON.stringify(outcome.data) : outcome.message }],
      isError: !outcome.ok,
    },
  };
}

/** A request under revision 2026-07-28: checked against its headers, answered with nothing remembered. */
function modern(message: Fields, id: Id, headers: McpHeaders, tools: Tools): Reply {
  const method = message.method as string;
  const params = isObject(message.params) ? message.params : {};
  const meta = isObject(params._meta) ? params._meta : {};
  const stated = meta[META_VERSION];
  const header = headers.protocolVersion?.trim() || undefined;

  if (typeof stated !== "string" || !isObject(meta[META_CLIENT_CAPABILITIES])) {
    return {
      status: 400,
      body: failure(
        id,
        INVALID_PARAMS,
        `Every request must carry params._meta with "${META_VERSION}" and "${META_CLIENT_CAPABILITIES}". This server speaks ${SUPPORTED_VERSIONS.join(", ")}.`,
      ),
    };
  }
  if (header === undefined) {
    return { status: 400, body: failure(id, HEADER_MISMATCH, "Header mismatch: the MCP-Protocol-Version header is missing.") };
  }
  if (header !== stated) {
    return {
      status: 400,
      body: failure(id, HEADER_MISMATCH, `Header mismatch: MCP-Protocol-Version header value '${header.slice(0, 40)}' does not match body value '${stated.slice(0, 40)}'.`),
    };
  }
  if (stated !== MODERN_VERSION) return { status: 400, body: unsupported(id, stated.slice(0, 40)) };

  const named = headers.method?.trim() || undefined;
  if (named === undefined) {
    return { status: 400, body: failure(id, HEADER_MISMATCH, "Header mismatch: the Mcp-Method header is missing.") };
  }
  if (named !== method) {
    return {
      status: 400,
      body: failure(id, HEADER_MISMATCH, `Header mismatch: Mcp-Method header value '${named.slice(0, 60)}' does not match body value '${method.slice(0, 60)}'.`),
    };
  }

  const complete = (value: Fields) => ({
    status: 200,
    body: result(id, { resultType: "complete", ...value, _meta: { [META_SERVER_INFO]: serverInfo } }),
  });

  switch (method) {
    case "server/discover":
      return complete({
        supportedVersions: SUPPORTED_VERSIONS,
        capabilities: { tools: { listChanged: false } },
        instructions,
        ttlMs: LIST_TTL_MS,
        cacheScope: "public",
      });
    case "tools/list":
      return complete({ tools: describeTools(tools), ttlMs: LIST_TTL_MS, cacheScope: "public" });
    case "tools/call": {
      const sent = headers.name;
      if (sent === undefined || sent === null || sent.trim() === "") {
        return { status: 400, body: failure(id, HEADER_MISMATCH, "Header mismatch: the Mcp-Name header is missing.") };
      }
      const wanted = typeof params.name === "string" ? params.name : "";
      if (decodeHeaderValue(sent.trim()) !== wanted) {
        return {
          status: 400,
          body: failure(id, HEADER_MISMATCH, `Header mismatch: Mcp-Name header value '${sent.trim().slice(0, 60)}' does not match body value '${wanted.slice(0, 60)}'.`),
        };
      }
      const called = callTool(tools, id, params);
      return "ok" in called ? complete(called.ok) : { status: 200, body: called.error };
    }
    default:
      return { status: 404, body: failure(id, METHOD_NOT_FOUND, `Method not found: ${method.slice(0, 60)}`) };
  }
}

/** A request under a handshake revision. Returns the JSON-RPC response and the status to send it with. */
function legacy(message: Fields, id: Id, headers: McpHeaders, tools: Tools): Reply {
  const method = message.method as string;
  const header = headers.protocolVersion?.trim() || undefined;
  if (header !== undefined && !(LEGACY_VERSIONS as readonly string[]).includes(header)) {
    return { status: 400, body: unsupported(id, header.slice(0, 40)) };
  }
  const ok = (value: Fields) => ({ status: 200, body: result(id, value) });

  switch (method) {
    case "initialize": {
      const asked = isObject(message.params) ? message.params.protocolVersion : undefined;
      const version =
        typeof asked === "string" && (LEGACY_VERSIONS as readonly string[]).includes(asked)
          ? asked
          : LEGACY_VERSIONS[0];
      return ok({
        protocolVersion: version,
        capabilities: { tools: { listChanged: false } },
        serverInfo,
        instructions,
      });
    }
    case "ping":
      return ok({});
    case "tools/list":
      return ok({ tools: describeTools(tools) });
    case "tools/call": {
      const called = callTool(tools, id, message.params);
      return "ok" in called ? ok(called.ok) : { status: 200, body: called.error };
    }
    default:
      return { status: 200, body: failure(id, METHOD_NOT_FOUND, `Method not found: ${method.slice(0, 60)}`) };
  }
}

/** One JSON-RPC message. `undefined` body with 202 means "taken, nothing to say". */
function one(message: unknown, headers: McpHeaders, tools: Tools): Reply {
  if (!isObject(message) || message.jsonrpc !== "2.0") {
    return { status: 400, body: failure(undefined, INVALID_REQUEST, 'Not a JSON-RPC 2.0 message: it must be an object with "jsonrpc": "2.0".') };
  }
  // A response to something this server never asked, or a notification: nothing to answer.
  if (typeof message.method !== "string") {
    return "result" in message || "error" in message
      ? { status: 202 }
      : { status: 400, body: failure(isId(message.id) ? message.id : undefined, INVALID_REQUEST, "The message has no method.") };
  }
  if (!("id" in message)) return { status: 202 };
  if (!isId(message.id)) {
    return { status: 400, body: failure(undefined, INVALID_REQUEST, "The request id must be a string or a number.") };
  }

  const params = isObject(message.params) ? message.params : {};
  const meta = isObject(params._meta) ? params._meta : {};
  const isModern =
    META_VERSION in meta ||
    headers.protocolVersion?.trim() === MODERN_VERSION ||
    message.method === "server/discover";
  return isModern
    ? modern(message, message.id, headers, tools)
    : legacy(message, message.id, headers, tools);
}

const defaultTools = createTools();

/**
 * Answers the body of one POST. `parsed` is the JSON already read; pass
 * `undefined` when it could not be parsed.
 */
export function handlePost(parsed: unknown, headers: McpHeaders, tools: Tools = defaultTools): Reply {
  if (parsed === undefined) {
    return { status: 400, body: failure(undefined, PARSE_ERROR, "The body is not valid JSON.") };
  }
  if (!Array.isArray(parsed)) return one(parsed, headers, tools);

  // Several messages in one POST: only the oldest Streamable HTTP revision had this.
  if (headers.protocolVersion?.trim() === MODERN_VERSION || parsed.length === 0 || parsed.length > MAX_BATCH) {
    return {
      status: 400,
      body: failure(undefined, INVALID_REQUEST, `Send one JSON-RPC message per POST${parsed.length > MAX_BATCH ? `, or at most ${MAX_BATCH} in a batch` : ""}.`),
    };
  }
  const bodies = parsed
    .map((message) => one(message, headers, tools))
    .flatMap((reply) => (reply.body !== undefined ? [reply.body] : []));
  return bodies.length > 0 ? { status: 200, body: bodies } : { status: 202 };
}
