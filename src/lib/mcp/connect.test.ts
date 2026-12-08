import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { siteConfig } from "../../site.config";
import {
  CONNECT_CHECKED_ON,
  MCP_PATH,
  MCP_URL,
  SERVER_KEY,
  connectFacts,
  connectGuides,
  copiedTexts,
  inspectorCommand,
} from "./connect";
import { serverInfo } from "./protocol";

describe("the address the page prints", () => {
  it("is the route the site serves, on the canonical host, with no trailing slash", () => {
    expect(MCP_URL).toBe(`${siteConfig.url}${MCP_PATH}`);
    expect(MCP_URL).toMatch(/^https:\/\/[a-z0-9.-]+\/mcp$/);
    expect(MCP_URL).not.toContain("://www.");
    const route = fileURLToPath(new URL(`../../app${MCP_PATH}/route.ts`, import.meta.url));
    expect(existsSync(route)).toBe(true);
  });

  it("names the server the way the server names itself", () => {
    expect(SERVER_KEY).toBe(serverInfo.name);
    expect(SERVER_KEY).toMatch(/^[a-z][a-z0-9-]*$/);
  });

  it("is the first of the facts for an unlisted client", () => {
    expect(connectFacts[0]).toEqual({ label: "Address", value: MCP_URL });
  });
});

describe("text a visitor copies", () => {
  it("is plain ASCII: straight quotes, plain hyphens, ordinary spaces", () => {
    for (const text of copiedTexts()) {
      expect(text, text).toMatch(/^[\x20-\x7E\n]+$/);
      expect(text, text).toBe(text.trim());
    }
  });

  it("carries the address exactly once wherever it carries an address", () => {
    for (const text of copiedTexts()) {
      const addresses = text.match(/https?:\/\/[^\s"']+/g) ?? [];
      for (const address of addresses) expect(address, text).toBe(MCP_URL);
      expect(addresses.length, text).toBeLessThanOrEqual(1);
    }
  });

  it("gives command-line options their two hyphens", () => {
    const commands = copiedTexts().filter((text) => /^(claude|gemini|npx) /.test(text));
    expect(commands.length).toBeGreaterThanOrEqual(3);
    for (const command of commands) {
      for (const option of command.match(/(?<=\s)-+[a-z]+/g) ?? []) expect(option, command).toMatch(/^--[a-z]+$/);
      expect(command, command).not.toContain("\n");
    }
    expect(inspectorCommand).toContain(`--cli ${MCP_URL} --transport http`);
  });

  it("gives config files that parse and point the server's name at the address", () => {
    const files = copiedTexts().filter((text) => text.startsWith("{"));
    expect(files.length).toBeGreaterThanOrEqual(3);
    for (const file of files) {
      const entry = (JSON.parse(file) as { mcpServers: Record<string, { url?: string; httpUrl?: string }> })
        .mcpServers[SERVER_KEY];
      expect(entry.url ?? entry.httpUrl, file).toBe(MCP_URL);
    }
  });
});

describe("the ways to connect", () => {
  it("each has its own id, something to do, and the vendor page it was read on", () => {
    const ids = connectGuides.map((guide) => guide.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const guide of connectGuides) {
      expect((guide.steps?.length ?? 0) + (guide.snippets?.length ?? 0), guide.id).toBeGreaterThan(0);
      expect(guide.sources.length, guide.id).toBeGreaterThan(0);
      for (const source of guide.sources) {
        expect(source.url, guide.id).toMatch(/^https:\/\//);
        expect(source.label.length, guide.id).toBeGreaterThan(8);
      }
    }
  });

  it("no step prints the address or a command: those go in a block with a Copy button", () => {
    for (const guide of connectGuides) {
      for (const step of guide.steps ?? []) {
        expect(step, guide.id).not.toContain("http");
        expect(step, guide.id).not.toContain("--");
      }
    }
  });

  it("is dated", () => {
    expect(CONNECT_CHECKED_ON).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
