/**
 * What `/agents` tells a person the tools are for, in plain words, and the
 * questions it suggests asking. `examples.test.ts` checks that every tool is
 * described and that each question can be answered by the calls listed for
 * it, so the page never promises something the server does not return.
 *
 * No firm is named in an example: a name on that page would be a
 * recommendation in all but word.
 *
 * Relative imports only, so tests load this file without the bundler.
 */

/** One line per tool, keyed by the tool's name, in the order shown. */
export const toolSummaries: { tool: string; label: string; text: string }[] = [
  {
    tool: "search_firms",
    label: "Find firms",
    text: "By words in the firm’s name, the legal matter, the region where it has an office, a language, or an embassy’s list of lawyers. Every match comes back, A to Z.",
  },
  {
    tool: "get_firms",
    label: "Read an entry",
    text: "What the firm’s own website states: offices, matters and languages, the phone, WhatsApp and email it publishes, the pages each fact was read on, and the date we last checked.",
  },
  {
    tool: "embassy_lists",
    label: "Check embassy lists",
    text: "Which governments publish a list of lawyers in Costa Rica, where each list is, and what the embassy says about relying on it.",
  },
  {
    tool: "closing_costs",
    label: "Work out closing costs",
    text: "The legal minimum notary fee for a deed and, for a sale, the transfer tax, registry fee and stamps, each with its law. For a value in dollars the assistant has to bring the exchange rate: the site never assumes one.",
  },
  {
    tool: "list_guides",
    label: "Point to a guide",
    text: "The site’s guides on hiring and checking a lawyer, each with its short answer and the date its facts were checked.",
  },
  {
    tool: "directory_overview",
    label: "Describe the directory",
    text: "How many firms are listed and how they are chosen, the count for each matter, region and language, and the official lookups for checking a license.",
  },
];

export type AgentExample = {
  /** A question to paste into an assistant once the server is connected. */
  ask: string;
  /** Calls that answer it. Tests run them and expect a result with something in it. */
  calls: { tool: string; args: Record<string, unknown> }[];
};

export const agentExamples: AgentExample[] = [
  {
    ask: "Use LawyerCR to find law firms in Guanacaste that handle residency and work in English. Include each firm’s phone number and the date its entry was checked.",
    calls: [{ tool: "search_firms", args: { matter: "immigration", office_region: "guanacaste", language: "en" } }],
  },
  {
    ask: "Which firms on the U.S. Embassy’s list of lawyers in Costa Rica handle real estate? Use LawyerCR.",
    calls: [{ tool: "search_firms", args: { embassy_list: "united-states", matter: "real-estate" } }],
  },
  {
    ask: "Is there a law firm in San José that works in German? Check LawyerCR.",
    calls: [{ tool: "search_firms", args: { office_region: "central-valley", language: "de" } }],
  },
  {
    ask: "With LawyerCR, work out the minimum notary fee and the transfer taxes on a house in Costa Rica that costs 150 million colones.",
    calls: [{ tool: "closing_costs", args: { value: 150_000_000 } }],
  },
  {
    ask: "I am Canadian. Does my embassy publish a list of lawyers in Costa Rica? Ask LawyerCR.",
    calls: [{ tool: "embassy_lists", args: {} }],
  },
  {
    ask: "According to LawyerCR, how do I check that a lawyer in Costa Rica is licensed before I hire one?",
    calls: [
      { tool: "directory_overview", args: {} },
      { tool: "list_guides", args: {} },
    ],
  },
];
