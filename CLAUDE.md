@AGENTS.md

# LawyerCR (lawyercr.com)

A directory of Costa Rican law firms for foreigners, a notary fee and closing cost calculator, a guide to verifying a lawyer, and guides. English, American spelling. The spec is `docs/SPEC.md`; the plan and its state are `docs/PLAN.md`; what to do after launch is `docs/LAUNCH.md`.

## Rules that are not negotiable

- **Nothing invented.** Every fact about a firm was read on the firm's own website. Every legal fact and amount comes from a statute, decree or official page, linked on the page that uses it. If it cannot be verified, leave it out.
- **No praise, no ratings, no rankings.** A listing states facts. `src/lib/firms.test.ts` rejects advertising words in a summary.
- **Entries are firms, not people.** A listing's `contact` block holds only what the firm's own site gives for reaching the office (contact page, header or footer): never a detail from a lawyer's profile page, a directory or an embassy list. WhatsApp only when the site links or labels the number as WhatsApp. If the site states a value two ways (a link that disagrees with its label), leave it out and say why in a comment.
- **Paid placement is labeled.** A firm with a `sponsored` block is shown first on the website with a "Sponsored" stamp and `rel="sponsored nofollow"`. In the answers the MCP server gives to AI agents it keeps its alphabetical place and carries `sponsored: true`. Never sell leads, take a share of fees, or sell position without the label: the bar's ethics code and the fee decree forbid the first two.
- **Not legal advice.** Guides and tools carry the `NotLegalAdvice` line and a date.

## Where things are

| What | Where |
|---|---|
| Site name, URL, nav, monetization IDs, crawler switch | `src/site.config.ts` |
| Firms | `src/data/firms.ts` (type in `firm-types.ts`) |
| Practice areas, regions, language names | `src/data/taxonomy.ts` |
| Text of each practice-area and region page | `src/content/list-pages.tsx` |
| Guides: metadata / body | `src/content/guides/registry.ts` / `src/content/guides/<slug>.mdx` |
| Official source addresses cited on more than one page | `src/data/sources.ts` |
| Every indexable page (feeds the sitemap and `llms.txt`) | `src/lib/site-pages.ts` |
| AI crawler names for `robots.txt`, with the vendor page each came from | `src/data/crawlers.ts` |
| Trust pages (about, how we work, contact, privacy, terms, disclosure, advertise) | `src/app/<name>/page.tsx`, laid out by `src/components/TextPage.tsx` |
| Embassy lists of lawyers | `src/data/official-lists.ts` |
| Slugs the router accepts under `/lawyers/` and `/guides/` | `src/data/route-slugs.json` |
| Notary fee scale and calculation | `src/lib/notary-fee.ts` |
| Transfer tax, registry fee and stamps | `src/lib/transfer-costs.ts` |
| Directory filtering and ordering | `src/lib/directory.ts` |
| MCP server for AI agents: endpoint / protocol / tools | `src/app/mcp/route.ts` / `src/lib/mcp/protocol.ts` / `src/lib/mcp/tools.ts` |
| The server's address, each client's setup steps and the date they were read | `src/lib/mcp/connect.ts` |
| What `/agents` says the tools do, and the questions it suggests | `src/lib/mcp/examples.ts` |
| Affiliate links | `src/data/affiliates.ts`, rendered only by `src/components/AffiliateLink.tsx` |
| Ad positions | `src/components/AdSlot.tsx` |
| Page metadata helper (title, canonical, share image) | `src/lib/metadata.ts` |
| JSON-LD builders | `src/lib/structured-data.ts` |
| Design tokens and component classes | `src/app/globals.css` |

## Adding or changing a firm

1. Open the firm's own website. Record only what it states: name as written, office towns in Costa Rica (if the site gives no office address, leave `offices` empty and say "no office address" in the summary; never take a town from an embassy list or a directory), the practice areas it lists (mapped to ids in `taxonomy.ts`), the languages the site is published in, and languages it says it works in.
2. Write one neutral sentence for `summary`. Put the pages you read in `sources` and today's date in `lastVerified`.
3. Fill `contact` from the firm's contact page (phone and WhatsApp as `+506########`, email in lowercase, the contact page's address) with today's date in `contact.read`, and add that page to `sources`. Leave the block out if the site gives nothing for the office.
4. Add `listedIn` only when an embassy's published list prints the firm's web address or an email address at the firm's own domain (a Gmail-type address does not count, nor does a name alone). The lists compared, and the firms on them that were not added, are in `docs/LAUNCH.md`; copy the label and address from an entry that already carries that list.
5. Keep the array in id order. Run `pnpm test`.
6. If the change makes a practice area or region reach three firms (or drop below), `route-slugs.test.ts` fails and prints the list to put in `src/data/route-slugs.json`. A new page also needs its text in `src/content/list-pages.tsx`.

To recheck a firm, reread its `sources`, fix what changed and update `lastVerified` (and `contact.read` if you reread the contact details; rereading only those does not change `lastVerified`). To remove one, delete its entry.

## Adding a guide

1. Add its metadata to `src/content/guides/registry.ts` and its slug to `src/data/route-slugs.json` (same order).
2. Write `src/content/guides/<slug>.mdx`. Start with the answer. Link every legal fact to its source. No em dashes, no filler.
3. Commercial links go through `<AffiliateLink id="...">`. List the ids in the guide's `affiliates` field: the template then prints the disclosure above the text, and `guides.test.ts` fails if the two disagree.
4. `pnpm test && pnpm build`.

## The MCP server (`/mcp`) and its page (`/agents`)

AI agents query the directory at `https://lawyercr.com/mcp`. It is public, read-only, has no sign-in and keeps no state. `/agents` ("Try with AI" in the menu) tells a person how to connect and what to ask.

- **Same rules as the pages.** A tool returns only fields that are already published, built field by field in `tools.ts` (never spread a `Firm` into an answer: `sponsored.since` and `paidThrough` must not leave). Results are every match, A to Z, with no limit and no score: a server that returned "the top five" would be ranking. Tool descriptions and the server's `instructions` tell the model the order is not a ranking and a listing is not a recommendation; `tools.test.ts` rejects praise words in them.
- **The office filter means "has an office in".** A firm whose site gives no office address matches no region and says so in `office_note`.
- **The fee tool calls the same functions as the calculator** and refuses a dollar value without an exchange rate from the caller.
- **The listing rules are written twice:** on `/how-we-work` and in `directory_overview` in `tools.ts`. Change both.
- **Protocol.** `protocol.ts` is written by hand with no SDK, so the server has no dependencies and no state. It answers two generations of MCP: revision 2026-07-28 (no `initialize`; the version, method and tool name travel in headers and in `_meta`) and the older revisions that open with `initialize`. When the specification publishes a new revision, read its changelog at modelcontextprotocol.io and add it; do not edit from memory. A GET answers 405 on purpose (no event stream).
- **Nothing is logged.** The route does not write requests anywhere, and the privacy page says so. If logging, rate limiting by caller or analytics is ever added there, change `/privacy` and `/agents` in the same commit.
- **Adding or changing a tool:** definition and handler in `tools.ts`, a line in `toolSummaries` in `examples.ts` (a test fails without it), tests in `tools.test.ts`. Refusals the model can fix come back as a result with `isError`, with the valid values in the text.
- **Setup steps on `/agents` come from each vendor's own documentation** and carry the date in `CONNECT_CHECKED_ON`. To recheck: reread every page in each guide's `sources` in `connect.ts`, change only what the page says, update the date. Never add a client or a menu name from memory.
- **Text to copy** (the address, commands, config files) lives in `connect.ts`, is printed in a `.copy-block` with a `CopyButton`, and must stay plain ASCII: `connect.test.ts` fails on a curly quote or a long dash. The site still has no monospace face; `.copy-block` uses the display face with ligatures off.
- **Testing it:** `pnpm test` covers tools and protocol. Against a running server: `npx @modelcontextprotocol/inspector --cli http://localhost:<port>/mcp --transport http --method tools/list` (add `--protocol-era legacy` or `modern` to force one generation).

## Adding a page

Add its folder under `src/app`, set its metadata with `pageMetadata()`, and add it to `sitePages()` in `src/lib/site-pages.ts`. `site-pages.test.ts` fails if a page exists that the list does not have. The privacy and disclosure pages read `site.config.ts` and the firm data, so they change by themselves when an ad ID, an affiliate ID or a sponsored listing is switched on; read them again after switching anything on.

## Framework notes (Next.js 16, Cache Components on)

- Read `node_modules/next/dist/docs/` before using an API from memory.
- Pages are static. Do not read the clock, cookies or headers in a server component. A client component that calls `useSearchParams` sits inside `<Suspense>` with a fallback that is real content (see `/lawyers` and the calculator).
- `params` and `searchParams` are promises.
- Unknown slugs under `/lawyers/` and `/guides/` are rewritten to `/not-found-page` in `next.config.ts`, which answers 404. Never rewrite to `/_not-found`.
- `next.config.ts` cannot import the data files; it reads `src/data/route-slugs.json`. The dev server reads it once at start, so after adding a slug, save `next.config.ts` (or restart) before opening the new page.
- Every page sets its metadata through `pageMetadata()` so the canonical and share image are always present. There is no canonical in the root layout.
- Design: `globals.css` holds the tokens. Headings and labels are Archivo set narrow, body is Literata, the only accent is the violet stamp color. No monospace, no card grids, no arrows on links.
- The hero's selects (`.blank`) are set larger than body text. A browser draws a select's opened list at the select's own font size, so the list is sized separately in `globals.css` (`base-select` plus a size on `option`). After changing them, open each list at desktop width and look.
- The menu is `src/components/SiteNav.tsx`, a client component that marks the current section with `aria-current`. It sits in `<Suspense>` in the header because it reads the address.
- Below 640px the header is one row: the list of sections is a `popover` that the Menu button opens (`.site-menu` in `globals.css`), so it works before scripts load. `SiteNav` closes it when a link is followed, because the header stays in place between pages.
- Phones come first on list pages: everything above the first firm is a scroll. On `/lawyers` the selects sit behind a bar below 768px (`DirectoryView`; a button in the browser, a checkbox and label in the server-rendered fallback, same height in both). On practice-area and region pages the list comes before the explanation, so the text in `list-pages.tsx` must not say where on the page the firms are ("the firms on this page", never "below").
- The name search on `/lawyers` matches firm names only (`matchesName` in `src/lib/directory.ts`: no case, accents, punctuation or spacing). `DirectoryExplorer` holds what is typed and chosen in state so the list answers each key; the address is a copy, written with `history.replaceState` when typing pauses and at once for a select. The address only leads when it changes from outside (Back, a link, a pasted address). The name field stays above the filter bar on phones. Test changes with real key presses, a select changed mid-typing, reload, Back and the header link.
- Pages the visitor has left stay in the document, hidden (Cache Components keeps up to three). An `id` that a button or label points at must be unique across pages, not only within one: `ContactMenu` takes the list's `scope` for this. Look elements up from a ref, not with `document.getElementById`.
- `FirmEntry.tsx` is a client module on purpose: a server page that renders `<FirmList>` sends the firms as data instead of every drawn entry a second time in the payload, which halves the list pages. Keep `FirmEntry` and `ContactMenu` free of server-only imports.
- A listing's Contact button opens `ContactMenu`, a `popover` with no state, so it works in the HTML before scripts load. `.contact-menu` in `globals.css` draws it three ways: a bottom sheet below 640px, a centered box above, and a menu anchored under the button where the browser supports anchor positioning. After changing it, open it at phone and desktop widths.
- Form controls are at least 44px tall; links that stand alone are at least 24px tall (`inline-block py-1`).

## Commands

```bash
pnpm dev            # development server (pick a free port: pnpm exec next dev --port 4321)
pnpm test           # vitest: fee math, transfer costs, directory logic, firm data, route slugs, MCP tools and protocol
pnpm lint
pnpm typecheck
pnpm build && pnpm start
```

Never free a port by killing whatever is listening on it. Other projects run on this machine; choose another port.

Companion agent skills are listed in `skills-lock.json` and installed into `.claude/skills/`, which is git-ignored. On a fresh clone restore them with `npx skills experimental_install`.

After any change to content or routes, run the site checker from the `domain-to-site` skill against a production build before pushing.
