/**
 * The crawlers AI products use, by the name each vendor documents for
 * robots.txt. Read at the pages below on `crawlersCheckedOn`; recheck them
 * when a vendor adds or renames a crawler. robots.ts builds its rules from
 * this list (a robots file cannot carry comments, so the notes live here).
 *
 * purpose:
 *   search    the vendor's index for AI search answers that link to sources
 *   user      fetches a page because a person asked the assistant to
 *   training  collects content that may be used to train models
 *
 * Search and user crawlers are always allowed: they are how the site gets
 * read and cited. Training crawlers follow `crawlers.allowAiTraining` in
 * src/site.config.ts.
 */
export const crawlersCheckedOn = "2026-12-07";

export type CrawlerPurpose = "search" | "user" | "training";

export type Crawler = {
  /** The token to write after "User-agent:" in robots.txt. */
  token: string;
  vendor: string;
  purpose: CrawlerPurpose;
  /** The vendor's page that documents it. */
  source: string;
  /** An example user-agent string from that page, used when testing what the crawler receives. */
  userAgent?: string;
};

const openai = "https://developers.openai.com/api/docs/bots";
const anthropic =
  "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler";
const perplexity = "https://docs.perplexity.ai/docs/resources/perplexity-crawlers";
const google = "https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers";

export const crawlers: Crawler[] = [
  {
    token: "OAI-SearchBot",
    vendor: "OpenAI",
    purpose: "search",
    source: openai,
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36; compatible; OAI-SearchBot/1.4; +https://openai.com/searchbot",
  },
  {
    token: "ChatGPT-User",
    vendor: "OpenAI",
    purpose: "user",
    source: openai,
    userAgent:
      "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot",
  },
  {
    token: "GPTBot",
    vendor: "OpenAI",
    purpose: "training",
    source: openai,
    userAgent:
      "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.4; +https://openai.com/gptbot",
  },
  { token: "Claude-SearchBot", vendor: "Anthropic", purpose: "search", source: anthropic },
  { token: "Claude-User", vendor: "Anthropic", purpose: "user", source: anthropic },
  { token: "ClaudeBot", vendor: "Anthropic", purpose: "training", source: anthropic },
  {
    token: "PerplexityBot",
    vendor: "Perplexity",
    purpose: "search",
    source: perplexity,
    userAgent: "Mozilla/5.0 (compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)",
  },
  {
    token: "Perplexity-User",
    vendor: "Perplexity",
    purpose: "user",
    source: perplexity,
    userAgent: "Mozilla/5.0 (compatible; Perplexity-User/1.0; +https://perplexity.ai/perplexity-user)",
  },
  // Not a crawler of its own: a robots.txt token that tells Google whether pages
  // Googlebot already fetched may be used for Gemini training and grounding.
  // It has no effect on Google Search.
  { token: "Google-Extended", vendor: "Google", purpose: "training", source: google },
];
