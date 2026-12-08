import { describe, expect, it } from "vitest";
import { firms } from "../../data/firms";
import { siteConfig } from "../../site.config";
import { agentExamples, toolSummaries } from "./examples";
import { MAX_FIRM_IDS, createTools } from "./tools";

const tools = createTools();

function data(tool: string, args: Record<string, unknown>): Record<string, unknown> {
  const outcome = tools.call(tool, args);
  if (!outcome?.ok) throw new Error(`${tool} ${JSON.stringify(args)} did not answer: ${JSON.stringify(outcome)}`);
  return outcome.data as Record<string, unknown>;
}

describe("what the page says the tools do", () => {
  it("describes every tool the server has, and no other", () => {
    expect(toolSummaries.map((item) => item.tool).sort()).toEqual(tools.definitions.map((tool) => tool.name).sort());
  });
});

describe("the questions the page suggests", () => {
  it("each names the site, so the assistant knows where to look", () => {
    for (const example of agentExamples) expect(example.ask, example.ask).toContain(siteConfig.name);
  });

  it("none names a firm", () => {
    for (const example of agentExamples) {
      for (const firm of firms) expect(example.ask, firm.name).not.toContain(firm.name);
    }
  });

  it("each can be answered: every call it needs returns something", () => {
    for (const example of agentExamples) {
      expect(example.calls.length, example.ask).toBeGreaterThan(0);
      for (const call of example.calls) {
        const answer = data(call.tool, call.args);
        if (call.tool === "search_firms") expect(answer.matched, example.ask).toBeGreaterThan(0);
      }
    }
  });

  it("the first one's phone numbers and dates are there to be given", () => {
    const first = agentExamples[0];
    expect(first.ask).toMatch(/phone number/);
    const found = data("search_firms", first.calls[0].args).firms as { id: string }[];
    const ids = found.slice(0, MAX_FIRM_IDS).map((firm) => firm.id);
    const entries = data("get_firms", { ids }).firms as { contact?: { phone?: string }; last_checked: string }[];
    expect(entries).toHaveLength(ids.length);
    expect(entries.some((entry) => entry.contact?.phone)).toBe(true);
    for (const entry of entries) expect(entry.last_checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("the country asked about is one the embassy tool answers for", () => {
    const asked = agentExamples.find((example) => example.ask.includes("Canadian"));
    expect(asked).toBeDefined();
    const lists = data("embassy_lists", {}).lists as { country: string }[];
    expect(lists.map((list) => list.country)).toContain("Canada");
  });

  it("the license question has its lookups and a guide", () => {
    expect(data("directory_overview", {}).check_a_license).toBeTruthy();
    const guides = data("list_guides", {}).guides as { title: string; short_answer: string }[];
    expect(guides.some((guide) => /licen|verif/i.test(`${guide.title} ${guide.short_answer}`))).toBe(true);
  });
});
