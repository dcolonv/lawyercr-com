# LawyerCR: specification

**Domain:** lawyercr.com · **Language:** English · **Launch size:** standard

The idea and the reasons for it are in [IDEA.md](IDEA.md). This document says exactly what gets built.

## 1. Identity

- **Name and wordmark:** "LawyerCR", written as one word with "CR" set inside a violet stamp frame. Tagline: "Find a lawyer in Costa Rica. Check them before you hire."
- **Voice:** plain, exact, unhurried. American spelling. Example: "A notary in Costa Rica is always a lawyer, but most lawyers are not notaries. Only a notary can sign the deed that transfers your property."
- **Look:** Costa Rican notarial paperwork: security paper, registry ink and the violet of a rubber stamp. No scales of justice, no navy and gold, no stock photos, no cream-and-serif editorial look.
  - Paper `#F2F5F1` (page background, a green-white), Sheet `#FFFFFF` (panels), Wash `#E4EBE6` (footer, table heads), Rule `#C3CEC7` (lines)
  - Ink `#141E33` (text and buttons, a blue-black), Muted `#4A5665` (secondary text)
  - Stamp `#5A3DB0` and Stamp deep `#40298A` (links, the stamps, the one accent)
  - Alert `#9C2318` (errors and warnings only)
  - Headings and labels in Archivo, set narrow through its width axis; body in Literata. Both through `next/font`. No monospace face.
  - Bold element, used once: the home page hero is a fill-in-the-blank sentence that continues the heading ("Find a lawyer in Costa Rica for ___ in ___ who works in ___") and is a real form that opens the directory.
  - Quiet recurring details: every listing carries the date it was last checked (a note under the firm's name since 2026-12-08; the page or list carries the stamp); a guilloche strip (the braided line from security paper) runs under the header; listings are register entries with labelled fields, not cards.

## 2. Pages

Every URL the site launches with.

| URL | Page | Purpose | Rendering |
|---|---|---|---|
| `/` | Home | Says what the site is in one line, lets the visitor pick a legal matter or region and go straight to matching firms, and points to the license check and the fee calculator | static |
| `/lawyers` | Directory | All listed firms with a search by firm name and filters for matter, region and language | static shell + client filters |
| `/lawyers/[slug]` | Practice-area and region lists | One page per practice area and per region that has at least three listed firms (for example `/lawyers/real-estate`, `/lawyers/guanacaste`): what that kind of lawyer does for a foreigner, what to check, and the matching firms | static |
| `/verify-a-lawyer` | License check guide | Step by step through the bar association and notary authority lookups, with the Spanish field labels translated | static |
| `/notary-fee-calculator` | Calculator | Minimum notary fee for a transaction value under the fee decree, with the working shown | static shell + client tool |
| `/official-lists` | Embassy lists | The lawyer lists embassies publish for their citizens, what each is, and what a listing does and does not mean | static |
| `/guides` | Guide hub | All guides grouped by task | static |
| `/guides/[slug]` | Guide | One question each (section 5) | static |
| `/about` `/how-we-work` `/contact` `/privacy` `/terms` `/disclosure` | Trust pages | `/how-we-work` holds the listing criteria, the correction and removal route, and the editorial policy | static |
| `/advertise` | Sponsorship | What a featured listing is, what it may contain, how to ask | static |
| `/agents` | Use the directory from an AI assistant | The MCP server's address, how to connect Claude, ChatGPT and other clients (each vendor's own steps, dated), what an assistant can ask, and what it is and is not given | static |
| `/mcp` | MCP server (added 2026-12-08) | Answers AI agents over Streamable HTTP: search firms, read entries, embassy lists, closing costs, guides, directory overview. Read-only, no sign-in, no state | POST handler |
| `/sitemap.xml` `/robots.txt` `/feed.xml` `/llms.txt` `/ads.txt` | Machine-readable | `ads.txt` answers 404 until an ad ID is set | generated |

**Navigation:** Find a lawyer · Verify a lawyer · Fee calculator · Guides · Try with AI
**Footer:** Directory (all firms, by matter, by region, official lists) · Guides · The site (about, how we work, advertise, contact) · Legal (privacy, terms, disclosure), plus one line stating that LawyerCR is not a law firm, gives no legal advice and is not affiliated with any firm listed or with the Colegio de Abogados.

## 3. The core feature

### 3.1 Directory

- **What the visitor does, step by step:** arrives on `/lawyers` (or a practice or region page), sees every matching firm as a ledger row, narrows by matter, region and language with one tap each, reads a row, follows the link to the firm's own site, and is reminded to check the lawyer they end up dealing with at `/verify-a-lawyer`.
- **Inputs (filters on `/lawyers`):**
  - Matter: single choice from the practice areas below, default "Any matter"
  - Region: single choice from the regions below, default "Anywhere in Costa Rica"
  - Language: "Any", "English" (the firm's site is published in English or it states that it works in English), and every other language at least one listed firm states
  - Firm name: free text matched against firm names only, ignoring case, accents, punctuation and spacing ("melendez" finds Meléndez & Bonilla, "reb" finds RE&B Abogados). Every typed word has to be in the name. It combines with the three selects. Added 2026-12-08 at the owner's request; the launch spec had left search out because the list is short enough to scan.
  - A "Clear filters" control when any filter or a name is set.
- **Data model** (`src/data/firms.ts`, one typed object per firm):
  - `id`, `name`, `website`
  - `offices`: list of `{ city, region }`, Costa Rican offices only, as stated on the firm's site
  - `practiceAreas`: ids from the fixed list, only those the firm's site lists
  - `siteLanguages`: languages the firm's website is published in
  - `statedLanguages`: languages the firm says it works in, if it says
  - `founded` (optional), `otherCountries` (optional)
  - `listedIn`: independent listings confirmed by loading the page (label and URL, no rank)
  - `summary`: one neutral sentence in our words
  - `sources`: the URLs the facts were read at; `lastVerified`: ISO date
  - `contact` (optional, added 2026-12-08): `{ phone, whatsapp, email, page, read }`, the office contact details the firm's own site publishes and the date they were read
  - `sponsored` (optional): `{ from, until }`; absent for every firm at launch
- **Practice areas:** real-estate (Real estate and property), immigration (Immigration and residency), corporate (Companies and business), tax (Tax), family (Family), estate (Wills and estates), litigation (Disputes and litigation), criminal (Criminal defense), labor (Employment), ip (Intellectual property), banking (Banking and finance), notary (Notary services).
- **Regions:** central-valley (San José and the Central Valley), guanacaste (Guanacaste and the Nicoya coast), central-pacific (Central Pacific), south-pacific (South Pacific), caribbean (Caribbean), northern (Northern zone).
- **Logic:** a firm matches when it lists the chosen matter, has an office in the chosen region, and satisfies the chosen language. Order is alphabetical by name, ignoring case and accents. A sponsored firm, when one exists, is shown first within the results it matches, labelled "Sponsored", and is otherwise identical. The page states the ordering rule.
- **Outputs:** per firm: name, a note "Checked <date>" under it, a Contact button (a menu of Call, WhatsApp, Email, Contact page and Website, whichever the firm publishes), office cities, practice areas as plain labels, languages (worded as "Website in English and Spanish" or "States it works in German"), independent listings as links, the one-sentence summary, a "Visit website" link, and "Sources" (the pages the facts were read on). Above the list: the count of matching firms and the ordering rule. Below: how firms get listed, and the reminder to verify.
- **Inclusion rule (shown on `/how-we-work`):** a firm is listed when it is a law firm or law office in Costa Rica with a working website that shows it practices in Costa Rica and states what legal work it does. Since 8 December 2026 the site no longer has to give an office address: a listing without one says so and matches no region. Listing is free, is not a recommendation, and says nothing about quality. A firm is removed if its site disappears, on its own request, or if it turns out not to be a law practice.
- **Edge cases:** no firm matches (say so, show the nearest wider result: the same matter in any region, with a one-tap way to switch); a typed name that no listed firm has (say that the directory lists N firms, not every firm in the country, and point to `/verify-a-lawyer`); a name plus a choice that match nothing (offer the name alone first); unknown filter value in the URL (ignored, treated as "any"); JavaScript disabled or a crawler (the full unfiltered list is in the HTML, and practice and region pages are plain static lists).
- **State and sharing:** `/lawyers?q=arias&matter=real-estate&region=guanacaste&lang=en`. The list answers each keystroke from state held in the page; the address is a copy written when typing pauses. Practice and region pages are the indexable versions of single filters; `/lawyers` with a query string is canonical to `/lawyers`.
- **Launch size of the dataset:** every firm that passes verification from the research set, expected 30 to 45. Fewer verified entries is acceptable; unverified entries are not.

### 3.2 Notary fee calculator

- **What the visitor does:** enters the value of a transaction, picks the kind of act, and sees the minimum notary fee the decree sets, bracket by bracket, with and without VAT.
- **Inputs:**
  - Value: number, default `100000000`. Must be greater than 0 and at most 1,000,000,000,000. Message when invalid: "Enter the value of the transaction as a number greater than zero."
  - Currency: `CRC` (default) or `USD`. With `USD` an exchange-rate field appears (colones per US dollar, required, greater than 0, no default). Message: "Enter today's exchange rate in colones per dollar. The Central Bank publishes it." The scale is defined in colones, so the value is converted first and results are shown in both currencies.
  - Kind of act: "Sale, mortgage or other contract with a value (general tariff, art. 74)" (default), "Acts charged at half the tariff (art. 75)", "Acts charged at a quarter of the tariff (art. 76)". The half and quarter options list the acts the decree names.
  - Add VAT: on by default, once the rate is confirmed in research.
- **Logic** (source: Executive Decree 41457-JP, "Arancel de Honorarios por Servicios Profesionales de Abogacía y Notariado", arts. 74 to 76, text published by the Colegio de Abogados, read 2026-12-07). The general tariff is marginal:
  - 2% of the value up to ₡11,000,000
  - plus 1.5% of the part above ₡11,000,000 up to ₡16,500,000
  - plus 1.25% of the part above ₡16,500,000 up to ₡33,000,000
  - plus 1% of the part above ₡33,000,000
  - never less than ₡60,500
  - Half tariff: 50% of the general result, never less than ₡60,500. Quarter tariff: 25% of the general result, never less than ₡60,500 (per property).
  - VAT: the fee multiplied by the VAT rate, shown as its own line.
  - Results are rounded to two decimals for display; no rounding between steps.
- **Outputs:** a table with one row per bracket (portion of the value, rate, fee), the subtotal, a line saying the minimum was applied when it was, VAT, the total, and the fee as a percentage of the value. Next to it: what the figure is (a legal minimum for the notary's fee; the notary may agree a higher fee in writing), what it leaves out (transfer tax, registry fees and stamps, which the buying-property guide covers), the decree citation with a link, and the date the figures were checked.
- **Edge cases:** empty or zero value (message, no result); value below ₡3,025,000 (minimum applies, said in words); very large values (formatted with separators, no overflow); USD chosen without a rate (message, no result); non-numeric text (message).
- **Worked examples to verify against** (general tariff, before VAT, computed by hand from the decree):

  | Value | Calculation | Minimum fee |
  |---|---|---|
  | ₡2,000,000 | 2% = ₡40,000, below the floor | ₡60,500 |
  | ₡11,000,000 | 2% | ₡220,000 |
  | ₡16,500,000 | ₡220,000 + 1.5% of ₡5,500,000 | ₡302,500 |
  | ₡33,000,000 | ₡302,500 + 1.25% of ₡16,500,000 | ₡508,750 |
  | ₡100,000,000 | ₡508,750 + 1% of ₡67,000,000 | ₡1,178,750 |
  | ₡250,000,000 | ₡508,750 + 1% of ₡217,000,000 | ₡2,678,750 |

  Half tariff on ₡100,000,000: ₡589,375. Quarter tariff on ₡100,000,000: ₡294,687.50. Half tariff on ₡4,000,000: general is ₡80,000, half is ₡40,000, floor applies: ₡60,500.
- **State and sharing:** `/notary-fee-calculator?value=100000000&currency=CRC&act=general&vat=1` (plus `rate=` for USD). The server-rendered fallback is the default example worked out by the same function.

### 3.3 MCP server (added 2026-12-08)

- **What it is for:** a person asks their AI assistant for a lawyer in Costa Rica, and the assistant answers from the directory's dated facts instead of from memory.
- **Address:** `https://lawyercr.com/mcp`, Streamable HTTP, JSON responses only, no sessions, no sign-in. Protocol revision 2026-07-28, and the revisions that open with `initialize` (2025-11-25, 2025-06-18, 2025-03-26, 2024-11-05) for older clients.
- **Tools (all read-only):**

  | Tool | Arguments | Returns |
  |---|---|---|
  | `search_firms` | `name`, `matter`, `office_region`, `language`, `embassy_list` (all optional) | Every matching firm, A to Z, in compact rows, with how many matched and the same search on the site |
  | `get_firms` | `ids` (up to 15, id or full name) | The full published entry: summary, offices, matters, languages, embassy lists, the contact details the firm publishes, the pages read and the dates |
  | `directory_overview` | none | Counts per matter, region, language and embassy list, how listings work, the official license lookups |
  | `embassy_lists` | none | Each embassy's list or statement, with links |
  | `closing_costs` | `value`, `currency`, `exchange_rate`, `act` | The minimum notary fee and, for a sale, transfer tax, registry fee and stamps, with the law for each. A dollar value needs the caller's exchange rate |
  | `list_guides` | none | Each guide's title, short answer, date and address |

- **Rules:** the same as the pages. No ranking: results are complete and alphabetical, and the server's instructions tell the model that the order is not a ranking and a listing is not a recommendation. A sponsored firm keeps its alphabetical place and is flagged. Nothing that is not already published is returned. Requests are not logged or stored by the site.
- **Not implemented:** resources, prompts, sign-in, a listing in the MCP Registry (needs the owner's account; see `LAUNCH.md`).

## 4. Data

| Data | Where it comes from | Stored as | Refreshed |
|---|---|---|---|
| Law firms | Each firm's own website, read 2026-12-07; independent listings only where the listing page was loaded | `src/data/firms.ts` | By hand; each entry carries its own date |
| Practice areas and regions | Fixed lists defined in this spec | `src/data/taxonomy.ts` | Never |
| Fee scale | Decree 41457-JP, https://www.abogados.or.cr/normativaCAB/arancel2019.pdf | `src/lib/notary-fee.ts` constants with the citation | When the decree is amended or indexed |
| Official lookups | https://www.abogados.or.cr/consultaagremiados/ and https://consulta.dnn.go.cr, both loaded 2026-12-07 | `src/data/official.ts` | By hand |
| Embassy lists | Each embassy's page, loaded during research | `src/data/official.ts` | By hand |
| Commercial links | Program pages confirmed to exist | `src/data/affiliates.ts` | By hand |

## 5. Content at launch

Two feature pages are articles in their own right (`/verify-a-lawyer` and `/official-lists`). The guides:

| # | Title | URL | The question it answers | Links to | Commercial links |
|---|---|---|---|---|---|
| 1 | Lawyer or notary in Costa Rica: who does what | `/guides/lawyer-vs-notary-costa-rica` | What is the difference, and which one do I need? | verify, calculator, real-estate list | none |
| 2 | How lawyer fees work in Costa Rica | `/guides/lawyer-fees-costa-rica` | What should a lawyer charge me, and is it negotiable? | calculator, how to choose, complaints | none |
| 3 | Do you need a lawyer to buy property in Costa Rica? | `/guides/lawyer-to-buy-property-costa-rica` | What does the lawyer or notary do in a purchase, and what do I pay? | real-estate list, calculator, lawyer vs notary, power of attorney | `wise` |
| 4 | Do you need a lawyer for Costa Rica residency? | `/guides/lawyer-for-costa-rica-residency` | Can I apply myself, and when is a lawyer worth it? | immigration list, apostille guide, verify | `safetywing` |
| 5 | Setting up a company in Costa Rica: where a lawyer comes in | `/guides/company-formation-costa-rica-lawyer` | What must a lawyer or notary do, and what do I owe each year afterwards? | corporate list, lawyer vs notary, fees | none |
| 6 | Power of attorney in Costa Rica: types and how to grant one from abroad | `/guides/power-of-attorney-costa-rica` | Which kind do I need and how do I sign it from home? | apostille guide, how to choose, real-estate list | none |
| 7 | Apostilles and official translations for Costa Rica | `/guides/apostille-costa-rica` | How do I make my foreign documents valid in Costa Rica? | residency guide, power of attorney | none |
| 8 | How to choose a lawyer in Costa Rica | `/guides/how-to-choose-a-lawyer-costa-rica` | What should I ask and what are the warning signs? | directory, verify, fees | none |
| 9 | How to complain about a lawyer or notary in Costa Rica | `/guides/complaint-against-lawyer-costa-rica` | Where do I report a problem and what can happen? | verify, fees, how to choose | none |

Each practice and region page also carries 150 to 300 words of its own explanation, not a repeated template.

**Rules for this site's content:**
- Authoritative sources are statutes and decrees (SCIJ, La Gaceta), and the sites of the Colegio de Abogados, the Dirección Nacional de Notariado, the Registro Nacional, the immigration authority and embassies. Every amount, rate, deadline and requirement links to one. A figure that could not be confirmed against one is left out and replaced by a link to where it is published.
- Spanish legal terms are given once in Spanish with the English beside them, because the visitor will meet the Spanish word on forms.
- Every guide states the date its facts were checked and carries the line that it is general information, not legal advice.
- Never claimed: that a firm is good, recommended, vetted or approved; that the site has used a firm; client counts, success rates, reviews. No named individual lawyers.

## 6. Search

- **Queries the site is built to answer:**
  - `/lawyers` and practice pages: "lawyer in Costa Rica", "English speaking lawyer Costa Rica", "Costa Rica real estate lawyer", "Costa Rica immigration lawyer", "Costa Rica family lawyer"
  - Region pages: "lawyer Guanacaste", "lawyer Tamarindo", "attorney Jacó", "lawyer Uvita Costa Rica"
  - `/verify-a-lawyer`: "how to check a lawyer in Costa Rica", "Colegio de Abogados lookup", "is my Costa Rica lawyer licensed"
  - `/notary-fee-calculator`: "notary fees Costa Rica", "Costa Rica notary fee calculator", "legal fees buying property Costa Rica"
  - Guides: the question in each title
- **Structured data by page type:** `WebSite` and `Organization` on the home page; `ItemList` of `LegalService` items (name, URL, locality only) on directory pages; `WebApplication` on the calculator; `Article` and `BreadcrumbList` on guides and on the two feature articles; `FAQPage` only where the questions are printed on the page. No ratings or reviews anywhere.
- **Redirects from the domain's old URLs:** `/index.htm` → `/`, `/indexsp.htm` → `/`, `/infoformen.htm` → `/lawyers`, `/privacy-policyen.htm` → `/privacy`.

## 7. Monetization

- **Sponsorship (main stream):** featured listings, described on `/advertise`. A featured firm appears first in the lists it matches on the website with a "Sponsored" label (in MCP answers it keeps its alphabetical place and is flagged; see 3.3), its website link carries `rel="sponsored nofollow"`, and it shows the same factual fields as everyone else. No praise, no ranking claims, flat fee, never a share of legal fees and never payment per client (bar ethics code arts. 29 and 30; fee decree art. 4). Placement is switched on per firm in `src/data/firms.ts`.
- **Affiliate programs:** Wise (international transfers; buying-property guide) and SafetyWing (insurance for a remote-worker application; residency guide). Links go through the registry and `AffiliateLink`; plain URLs until an ID is set.
- **Ad slots:** `guide-mid` (after the first section of a guide), `guide-end`, `directory-end` (below the results), `calculator-end` (below the explanation, never between the inputs and the result). Nothing on `/verify-a-lawyer` above the steps.
- **Newsletter:** not included at launch.
- **Everything is off at launch** and switches on from `src/site.config.ts` (and `src/data/firms.ts` for a sponsored listing).

## 8. Technical

- **Stack:** Next.js (App Router, TypeScript, Tailwind) on Vercel, as scaffolded by `create-next-app`. Version-specific rules come from `node_modules/next/dist/docs/`.
- **Dependencies beyond the scaffold:** `@vercel/analytics` (visits, no cookies); Vitest (tests); MDX support for guides only if the bundled docs' current approach is simple, otherwise guides are typed TSX modules in `src/content/guides/` (decided at scaffold time and recorded in `CLAUDE.md`).
- **Rendering and caching:** every page is static. The directory filters and the calculator run in the browser on data already in the page. Nothing is fetched at build or run time.
- **Tests:** the fee function against every worked example in 3.2 and its edge cases; the directory filter and ordering logic; a data check that every firm has an https website, at least one office with a known region, known practice-area ids, at least one source and a valid date, and that no summary contains praise words.
- **MCP server:** `src/app/mcp/route.ts` is the site's only request handler. The protocol layer is written by hand (`src/lib/mcp/protocol.ts`), so it adds no dependency.
- **No database, no login, no paid services, no secrets needed to build.**

## 9. Out of scope for launch

- A page per firm: there is not enough verified to say about each to make the page worth landing on.
- Individual lawyers by name: cannot be verified in bulk and raises privacy questions (see IDEA.md).
- Reviews and ratings: nothing real to base them on.
- An enquiry form that forwards clients to firms: paying for referrals conflicts with the ethics code.
- Full closing-cost estimates (transfer tax, registry fee, stamps) inside the calculator: added once every rate has been confirmed against its statute; until then the property guide explains them with sources.
- A Spanish edition and a newsletter: after there is traffic to justify them.

## 10. Done means

- [ ] The directory filters correctly and the calculator matches every worked example in section 3
- [ ] Every page in section 2 exists and every guide in section 5 is written
- [ ] `lint`, tests and `build` pass
- [ ] `site_check.py` reports no errors locally and on the live site
- [ ] The site has been looked at on desktop and phone widths
- [ ] Live on Vercel, repository connected, domain attached
- [ ] `MONETIZATION.md` and `LAUNCH.md` written
