# LawyerCR: launch notes

**Live now:** https://lawyercr-com.vercel.app
**Will be at:** https://lawyercr.com once DNS is pointed
**Repository:** https://github.com/dcolonv/lawyercr-com
**Vercel project:** lawyercr-com (team david-colns-projects, Pro plan)
**Launched:** 2026-12-07

## 1. Point the domain (the one step left)

The domain's nameservers are `dns1.registrar-servers.com` and `dns2.registrar-servers.com`, so the records are edited at the registrar. Set:

| Type | Name | Value |
|---|---|---|
| A | `@` | `216.150.1.1` |
| A | `@` | `216.150.16.1` |
| CNAME | `www` | `309686813ac7fa28.vercel-dns-016.com` |

Remove any existing `A`, `AAAA`, `CNAME` or URL-redirect records on those two names first. Today the bare domain points at `162.255.119.109`, which is not Vercel; that record has to go. Vercel issues the certificate by itself within minutes of the change, and `www` redirects to the bare domain (308). Both names are already attached to the project and Vercel asked for no verification record.

## 2. What was built

A directory of law firms in Costa Rica for foreigners, with the tools a foreigner needs before hiring one. Each of the 68 entries records only what the firm says on its own website, links the pages that were read and shows the date. Around it: a calculator for the legal minimum notary fee and the taxes and stamps on a property transfer, a walkthrough of the two official license registers, an index of the lawyer lists embassies publish, and nine guides tied to primary sources.

| Section | Pages |
|---|---|
| Directory | `/lawyers`, 12 practice-area pages and 4 region pages under `/lawyers/` |
| Notary fee and closing cost calculator | `/notary-fee-calculator` |
| License check | `/verify-a-lawyer` |
| Embassy lists | `/official-lists` |
| Guides | 9, hub at `/guides` |
| Trust pages | About, How we work, Contact, Privacy, Terms, Disclosure, Advertise |
| For AI assistants | `/agents` (how to connect), and the MCP server itself at `/mcp` |

39 indexable pages in all, plus `/sitemap.xml`, `/robots.txt`, `/feed.xml` and `/llms.txt`.

## 3. Changing the site

`CLAUDE.md` in the repository has the step-by-step version of each of these.

- **Settings, name, contact address, IDs:** `src/site.config.ts`
- **Firms:** `src/data/firms.ts`. Record only what the firm's own site states, with the pages read in `sources` and the date in `lastVerified`.
- **Guides:** metadata in `src/content/guides/registry.ts`, text in `src/content/guides/<slug>.mdx`, slug in `src/data/route-slugs.json`. The guide then appears in the hub, the sitemap, the feed and `llms.txt`.
- **Fee scale and transfer charges:** `src/lib/notary-fee.ts` and `src/lib/transfer-costs.ts`. Tests hold the worked examples.
- **Commercial links:** `src/data/affiliates.ts`
- **MCP server:** tools in `src/lib/mcp/tools.ts`, the setup steps printed on `/agents` in `src/lib/mcp/connect.ts`. New firms and guides reach the server by themselves: it reads the same data files.
- Push to `main` and Vercel deploys.
- Run locally: `pnpm install`, `pnpm dev`. Check before pushing: `pnpm lint && pnpm test && pnpm build`.

## 4. After DNS is live

- [ ] Open https://lawyercr.com and https://www.lawyercr.com and confirm both work
- [x] Create the mailbox `hello@lawyercr.com` (done, confirmed by the owner on 8 December 2026)
- [ ] Add the site to Google Search Console (choose "Domain", verify with the DNS record it gives you) and submit `https://lawyercr.com/sitemap.xml`
- [ ] Do the same in Bing Webmaster Tools; it can import from Search Console
- [ ] Request indexing of the home page, `/lawyers` and `/notary-fee-calculator` once in Search Console; asking again does not speed it up
- [ ] About three weeks after DNS: review the Pages (indexing) report and fix whatever is listed as not indexed
- [ ] Once there are impressions: review queries at positions 8 to 20 and improve those pages first
- [ ] About a month after DNS: ask ChatGPT, Perplexity, Copilot and Google the questions this site answers ("how much does a notary charge in Costa Rica", "how do I check that a Costa Rican lawyer is licensed", "do I need a lawyer to buy property in Costa Rica") and note whether the site is cited; repeat every few months
- [ ] Open the Analytics tab of the Vercel project and confirm visits are being counted. It is enabled and the script answers on the live site; whether views reach the dashboard could not be checked from here.
- [ ] Follow [MONETIZATION.md](MONETIZATION.md)

**Search audit at launch.** Lighthouse scored SEO 100 and agentic browsing 100 on the home page and the calculator on the live address, and on the home page, the directory, a practice-area page, the calculator and a guide on the local production build. The site checker crawled all 38 pages on the live address with no errors and no warnings. Found by the audit and fixed before launch: two meta descriptions that were too long, heading levels skipped on the directory and the calculator, and too few in-text links to the About, Privacy and Terms pages. Found by the interface review and fixed: tables wider than a phone screen (the amounts column was cut off), dollar equivalents pushing the calculator's table off-screen, straight quotes in the text, Spanish screen labels not marked as Spanish, and hand-written date formatting. Not measured, because a new site has no data yet: indexing, rankings, links from other sites, field speed data, and citations in AI answers.

**AI search.** Every crawler is allowed, including AI search crawlers and AI training crawlers. Each of the crawlers below was sent to the home page, the calculator, the directory and a guide on the live address, and each received status 200 with the page's content in the HTML. To keep training crawlers out, set `crawlers.allowAiTraining` to `false` in `src/site.config.ts`: `robots.txt` then disallows `GPTBot`, `ClaudeBot` and `Google-Extended`, and the search and user-fetch crawlers (`OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`) stay allowed. The names are in `src/data/crawlers.ts` with the vendor page each came from, read on 2026-12-07:

- OpenAI: https://developers.openai.com/api/docs/bots
- Anthropic: https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler
- Perplexity: https://docs.perplexity.ai/docs/resources/perplexity-crawlers
- Google: https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers

`/llms.txt` lists the key pages for assistants that read it. It is an experimental convention and no AI product is known to depend on it.

## 5. Things to know

**Needs you**

- **`hello@lawyercr.com` exists** (set up by the owner, confirmed 8 December 2026). The address is on the trust pages and is how a firm asks for a correction or removal, so read it regularly. To use another address, change `contactEmail` in `src/site.config.ts`.
- **No Costa Rican lawyer has reviewed the content,** and the site says so on `/about` and `/how-we-work`. The guides were researched and written with the help of AI from statutes, decrees and official pages, which are linked. Read them before promoting the site, ideally with a lawyer admitted in Costa Rica. Readers act on legal information.
- **Privacy, Terms and Disclosure are starting points,** not reviewed by a lawyer. The terms name no governing law.
- **The site calls itself an independent publication** and names no person or company, because no publisher was set. To name one, fill `publisherName` in `src/site.config.ts` and read `/about` again.
- **Firms were not contacted.** Each is listed from its own public website. A firm may object; the published answer is removal on request, so act on those emails promptly.
- **Contact details (added 8 December 2026).** Each listing has a Contact button with the phone, WhatsApp line, email and contact page the firm's own site gives for its office: 67 of 68 firms have at least one (63 phone, 21 WhatsApp, 59 email, 54 contact page). BLP has none because its site refuses automated readers and the test browser alike; it shows a plain Website button. Two values were left out because the firm's own page states them two ways: Aguilar Castillo Love's email (the link says info@, the text says inf@) and Kelso.Legal's phone (the text says 2665-0463, the link dials 2666-0463). No number was dialed and no message was sent, so a line that is published but out of service would not have been caught. A one-lawyer office's published address sometimes carries the lawyer's name; that is what the listing shows, and `/how-we-work` says so.
- **Page weight of `/lawyers`.** 409,594 bytes uncompressed with 68 firms, about 6 KB a firm; the checker warns above 600,000. It was 591,605 until 8 December 2026, when the firm list became a client boundary (`FirmEntry.tsx`): the page used to carry every drawn entry twice, once as HTML and once in the data React starts from. The practice-area and region pages halved the same way. If the list ever approaches the limit again, the next step is paging it.

**MCP server for AI assistants (added 8 December 2026)**

- **What it is.** `https://lawyercr.com/mcp` answers AI agents: search firms by name, matter, office region, language or embassy list; read entries with contact details and sources; embassy lists; closing costs; guides; an overview. Read-only, no sign-in, no state, nothing logged by the site. `/agents` ("Try with AI" in the menu, a section on the home page, a footer link) explains it to a person. The tools are specified in `docs/SPEC.md` 3.3.
- **What was run against it, 8 December 2026.** On the live address: the official MCP Inspector (`@modelcontextprotocol/inspector`) listed the six tools in both protocol generations and with the command printed on `/agents`; the official client library (`@modelcontextprotocol/client` 2.4.0) connected, listed and called tools; Claude Code, given the server by a config file for one run, answered the page's U.S. Embassy question with all 20 matching firms in alphabetical order. On the local build, Claude Code also answered the Guanacaste and German questions (16 and 3 firms, with phone numbers and dates), and the conformance suite's `server-initialize`, `ping` and `tools-list` scenarios passed. The sign-in discovery addresses under `/.well-known/` answer 404, as they should for a server with no sign-in, and `www.lawyercr.com/mcp` redirects to the address the page prints. Not run: the Claude apps' connector screen, ChatGPT, VS Code, Cursor and Gemini CLI. Their steps are documented from the vendors' pages only.
- **Needs you: connect it once in your own Claude account.** The steps on `/agents` for Claude and ChatGPT were copied from Anthropic's and OpenAI's help pages on 8 December 2026 and were not clicked through, because that needs a signed-in account. In Claude: Customize, Connectors, "+ Add", "Add custom connector", paste the address, "No sign-in". If a menu reads differently, correct `src/lib/mcp/connect.ts`. The ChatGPT path needs a Business, Enterprise or Edu workspace.
- **Decision to confirm: a sponsor gets no better place in agent answers.** The server returns every match A to Z and marks a sponsor with `sponsored: true`. `/advertise` and `/how-we-work` say so. Putting a paying firm first in what an AI assistant reads would be selling position where the reader cannot see the label, so it was left out; changing it means changing those two pages and `/agents` too.
- **Not done: a listing in the MCP Registry.** It would make the server findable from inside some clients. It publishes under your identity, so it was left to you. The registry (in preview on 8 December 2026) offers two ways to sign in, and the choice fixes the server's name: `mcp-publisher login github` gives a name under `io.github.<your user>/`, and proof of the domain (a DNS TXT record on `lawyercr.com`, or a file served by the site) gives one under `com.lawyercr/`, which shows that the name and the address belong together. Then a `server.json` with a `remotes` entry of type `streamable-http` and `mcp-publisher publish`. The steps are at https://modelcontextprotocol.io/registry/quickstart, https://modelcontextprotocol.io/registry/authentication and https://modelcontextprotocol.io/registry/remote-servers.
- **No rate limit.** The endpoint is the site's only request handler; each call is a small computation over data in memory, and a request body over 64 KB is refused. If it is ever abused, add a rate-limit rule for the path `/mcp` in the Vercel project's Firewall settings rather than in code, and say so on `/privacy` if the rule identifies callers.
- **Recheck with the rest.** The setup steps carry their own date (`CONNECT_CHECKED_ON`). Reread each vendor page when rechecking firms. The MCP specification changes too: the server answers revision 2026-07-28 and the four before it; a client built for a later revision is told which ones are supported.

**Not confirmed, and said so on the page**

- **Investor residency minimum.** The amount that applies to applications filed after 14 July 2026 could not be settled from official sources; the residency guide explains the two figures in circulation and tells the reader to confirm.
- **The immigration authority's live pages** (DGME) refused requests. Requirements attributed to them come from copies saved by the Internet Archive in June and December 2026. Processing times and country-specific police certificates were not found at an official source.
- **Fiscal stamp.** The articles of the Código Fiscal that created the general fiscal stamp were repealed in December 2024, so the calculator shows none. Confirm with a notary.
- **The Registry's 6% discount** on charges paid at filing: the law mentions it; how it is applied today was not verified, so the calculator leaves it out.
- **Fee indexation.** Decreto 41457-JP provides for adjustments; no adjustment after 2019 was found. The calculator states the version it uses and the date it was checked. If the bar association publishes new amounts, change `src/lib/notary-fee.ts` and its tests.
- **National Registry.** Its website could not be reached, so the current steps, platform and charges for registering a company are not on the site, and neither is the final date for older companies to register a notification email.
- **Changes on 1 May 2027.** Ley 10983 moves the immigration authority to another ministry and amends the Código de Comercio from that date. What it changes for companies was not confirmed. Reread the company and residency guides in April 2027.
- **2027 corporation tax figures** (base salary, payment day, filing window) could not be confirmed when the company guide was written.
- **Apostille price in Costa Rica.** The foreign ministry's website refused requests.
- **Bar lookup vocabulary.** The license-check page describes the values seen on the day ("NO APLICA", "Al día"); other values exist that were not seen.
- **Affiliate terms.** Commission and cookie length for Wise and SafetyWing were not confirmed on the programs' own pages.
- **Demand was not measured** with a keyword tool. The concept rests on forum threads, competing pages and the fact that embassies maintain lawyer lists.

**Assumptions**

- English, American spelling, for foreigners. A Spanish edition is a later decision.
- Entries are firms, never individual lawyers.
- A practice-area or region page exists only when at least three listed firms match. The Caribbean coast and the northern zone have no page yet for that reason.
- The domain was used by a law firm's site in the past. The site states that it has no connection to earlier sites on the address, and three old addresses redirect to current pages.

**Tooling**

- Lighthouse was run through `npx`; nothing was installed globally on this machine during the run.
- Agent skills for this project are in `.claude/skills/` and recorded in `skills-lock.json`; on a fresh clone restore them with `npx skills experimental_install`.
- The checker follows every outbound link. On the live run, 191 of 199 answered and none was dead; 8 gave the checker no usable answer (some official servers refuse automated requests). Those pages were read during research.

## 6. Content roadmap

The next guides worth writing, in order of expected value. Demand is inferred, not measured; let Search Console reorder this list once there are impressions. Each one has to meet the same rule as the launch guides: every legal fact from a statute, decree or official page, linked.

| # | Title | The question it answers | Why now |
|---|---|---|---|
| 1 | Who pays closing costs in Costa Rica, buyer or seller? | How are the notary fee, taxes and stamps split, and can the contract change it? | The calculator already holds every rate; this is the question a buyer asks next |
| 2 | Buying property in Costa Rica through a company | Should the title be in my name or a company's, and what does each cost per year? | Joins the property and company guides, both live |
| 3 | Residency categories compared: pensionado, rentista, inversionista | Which category fits my income and what does each require? | The residency guide covers the lawyer's role; the comparison is the page people search for first |
| 4 | Remote-worker (digital nomad) permit: do you need a lawyer? | What the application asks for and what a lawyer adds | Short stays are the largest group of new arrivals; the insurance link already has a natural home here |
| 5 | Beachfront and the maritime zone: what a foreigner can hold | What is a concession, who can hold one, and what to check | Ley 6043 is already a cited source; mistakes here are expensive |
| 6 | Escrow and deposits: who may hold your money | Is it safe to wire a deposit, and to whom? | Needs research into who is authorized; high stakes for buyers |
| 7 | Annual obligations of a Costa Rican company | What must be paid and filed each year, and what happens if it is not | Recurring search every January; update when the 2027 figures are published |
| 8 | Wills and inheritance for foreigners with assets in Costa Rica | Do I need a Costa Rican will, and how does probate work there? | The estate practice page exists and has no guide behind it |
| 9 | Divorce and child custody in Costa Rica for foreigners | Which court, which law, and what a lawyer may charge | The family practice page has no guide behind it |
| 10 | If you are arrested in Costa Rica | Your rights, the public defender, and what your embassy can do | Pairs with the embassy lists page; embassies publish official guidance to cite |
| 11 | Hiring an employee in Costa Rica: what the law requires | Contracts, social security registration, termination | The labor practice page has no guide behind it |
| 12 | Getting a US document apostilled for Costa Rica | Which office apostilles which document | The apostille guide covers the Costa Rican side; one page per sending country, starting with the largest |
| 13 | Official translations in Costa Rica | When a translation must be by an official translator and how to find one | Ley 8142 is already a cited source |
| 14 | How to read a Costa Rican property title report | What each section of the registry report shows | Wait until the National Registry's site can be read |
| 15 | Squatters and absentee owners | What the law says about possession and how owners protect land | A known worry among foreign owners; needs careful sourcing |
| 16 | Lawyers' fees in court cases, with examples | How the percentage scale for litigation works | Extends the fees guide; a second calculator could follow (section 7) |
| 17 | Opening a bank account as a foreigner or a new company | What banks ask for and where a lawyer is needed | The banking practice page has no guide behind it |
| 18 | Costa Rican legal terms in plain English | What abogado, notario, escritura, protocolo, personería and poder mean | A reference page other sites can link to; reuses definitions already on the site |

**More firms.** The directory is the reason to come back. Names that came up during research and were not read against the listing rule before launch, to look up and check on their own websites: Caoba Legal, LatinAlliance, Cordero & Cordero, and any firm with an office in Limón or on the Caribbean coast. Nothing about them has been verified.

**Embassy lists compared (8 December 2026).** The directory was compared with the five lists that publish names: the U.S. Embassy PDF (32 entries), the U.K. government's search tool (23 entries with every kind of help chosen), and the German (11), French (12) and Italian (4) embassy lists. Twenty firms found there were added after reading their own sites. No other embassy publishes names: Austria, Belgium, Brazil, Canada, Ireland, Luxembourg, the Netherlands, New Zealand, Portugal, South Africa, Spain and Switzerland were checked.

- **"Also listed in" follows the web address a list prints, or an email address at the firm's own domain.** The publisher widened the rule on 8 December 2026 to include the email address. Five labels rest on an email address alone: Despacho Tiffer (German), ILA Legal (U.S.), BDS Asesores (Italian), ALTA and Central Law (French). Two rest on an earlier address of the firm: Simple Legal Consulting (simplecr.com, which forwards to its site; U.K.) and Niehaus Abogados (ninclaw.com, which redirects to niehausabogados.com without `www`, a form that does not load, while the list and the site both name Dr. Walter Niehaus; German). The second is an inference, not a printed match. A Gmail-type address or a name alone never counts. `/how-we-work` and `/official-lists` state the rule.
- **A listing no longer needs an office address on the firm's site** (publisher's decision, 8 December 2026). Allan Garro Law is the one case: its site gives coverage areas and no town, so its entry has no office, says so, and appears under no region. The town is not taken from the embassy lists, because every fact in an entry comes from the firm's own site. If its site ever gives an address, add the office.
- **Named on a list and not added,** to look at again at the next recheck: Pacheco Coto, Brenes Vargas, avocat-costarica.com and the Andreas Hase office (the site's security certificate does not match or has expired, so a browser shows a warning); Chacon & Chacon, Biouris, Bufete Niehaus, cribo.cr and golegalcr.weebly.com (the address did not answer or returned an error); A Professional Corporation Costa Rica Law (the site names no legal work); CCA Abogados, ccaabogados.com (the home page's text carried unrelated outbound links on the day it was read, its phone link and label disagree, and the publisher chose to keep it out); and the lawyers who give only a Gmail address, who have no site of their own.
- **Two listed sites refuse automated requests** (glalegal.com answers 502, lexincorp.com drops the connection) and open normally in a browser. The checker counts them as "could not be verified", not dead.
- **Look inside collapsed sections.** Niehaus Abogados states its office only in an answer on its FAQ page that is closed until clicked; a first read missed it. Its site is a single page that draws its sections in the browser, and the sections' own addresses answer 404 to a plain request, so the entry links only the home page.

**Rechecks.** Reread every firm's `sources` at least twice a year and update `lastVerified`, and its contact details with them (`contact.read`): phone numbers and WhatsApp lines change more often than practice areas. Recheck the fee decree, the transfer charges and the embassy lists on the same schedule; each has its own "checked" date in the data.

## 7. Feature roadmap

- A script that lists firms whose `lastVerified` is older than six months.
- A listing for the MCP server in the MCP Registry (see section 5).
- Counting Contact clicks per firm and channel (Vercel Analytics custom events). It is the number a firm would ask for before paying for a sponsored listing. Off today: it changes what the privacy page has to say, so switch it on deliberately.
- Mortgage charges in the calculator, once each rate is confirmed against its statute.
- A second calculator for the lawyers' general fee scale in court cases.
- Firm-submitted listings with a review step. Needs a form handler or an inbox routine; no paid service is required for the second.
- A consent banner before display ads go live for visitors in the EU, the UK and Switzerland.
- A Spanish edition, if Search Console shows Spanish queries.
- A newsletter on changes to fees and residency rules, once there are returning visitors.
- Ruled out, not postponed: an enquiry form that passes clients to firms for payment. The bar's ethics code forbids lawyers from obtaining clients through third parties.
