import { handlePost } from "@/lib/mcp/protocol";
import { absoluteUrl } from "@/site.config";

/**
 * The MCP endpoint: how an AI agent queries the directory. Streamable HTTP,
 * no session, one JSON answer per POST. The protocol is in
 * `src/lib/mcp/protocol.ts` and the tools in `src/lib/mcp/tools.ts`; this file
 * only reads the request and writes the response. `/agents` explains it.
 *
 * - Read-only and public: no sign-in, no cookies, nothing private behind it.
 *   So any website may call it from a browser (CORS is open). The spec's rule
 *   to check `Origin` guards servers that sit on someone's own machine or
 *   network, where another site could reach data it should not; here every
 *   origin gets the same public answer.
 * - Nothing about a request is written down: do not log bodies or arguments.
 *   `/privacy` says so.
 * - A POST is never cached or prerendered. GET and DELETE answer 405: no
 *   stream is offered and there is no session to end.
 */

/** Far above any real message (a call is a few hundred bytes); keeps junk small. */
const MAX_BODY_BYTES = 64 * 1024;

const ALLOW = "POST, OPTIONS";
const DEFAULT_HEADERS =
  "Content-Type, Accept, Authorization, MCP-Protocol-Version, Mcp-Method, Mcp-Name, Mcp-Session-Id, Last-Event-ID";

const cors = (request: Request): Record<string, string> => ({
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": ALLOW,
  // Whatever the browser says it will send: clients add headers of their own (tracing, tool parameters).
  "Access-Control-Allow-Headers": request.headers.get("access-control-request-headers") ?? DEFAULT_HEADERS,
  "Access-Control-Max-Age": "86400",
  Vary: "Access-Control-Request-Headers",
});

function json(request: Request, status: number, body: unknown, extra: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...cors(request),
      ...extra,
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > MAX_BODY_BYTES) {
    return json(request, 413, {
      jsonrpc: "2.0",
      error: { code: -32600, message: "The request is too large." },
    });
  }
  let parsed: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return json(request, 413, {
        jsonrpc: "2.0",
        error: { code: -32600, message: "The request is too large." },
      });
    }
    parsed = JSON.parse(text);
  } catch {
    parsed = undefined;
  }

  const reply = handlePost(parsed, {
    protocolVersion: request.headers.get("mcp-protocol-version"),
    method: request.headers.get("mcp-method"),
    name: request.headers.get("mcp-name"),
  });
  if (reply.body === undefined) {
    return new Response(null, { status: reply.status, headers: { "Cache-Control": "no-store", ...cors(request) } });
  }
  return json(request, reply.status, reply.body);
}

/** No stream to open and no session to end. A person who opens the address in a browser is told where to go. */
function notAllowed(request: Request): Response {
  return json(
    request,
    405,
    {
      jsonrpc: "2.0",
      error: {
        code: -32600,
        message: `This is an MCP endpoint for AI agents and it answers POST only. How to connect: ${absoluteUrl("/agents")}`,
      },
    },
    { Allow: ALLOW },
  );
}

export function GET(request: Request): Response {
  return notAllowed(request);
}

export function DELETE(request: Request): Response {
  return notAllowed(request);
}

export function OPTIONS(request: Request): Response {
  return new Response(null, { status: 204, headers: { Allow: ALLOW, ...cors(request) } });
}
