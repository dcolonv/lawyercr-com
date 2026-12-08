# LawyerCR

The source of [lawyercr.com](https://lawyercr.com): a directory of law firms in Costa Rica, written in English for people who are not from there and need a lawyer or a notary.

## What is on the site

- **A directory of 68 law firms.** Each entry records only what the firm says on its own website (name, offices, the work it lists, its languages), links the pages that were read and shows the date they were read. It can be searched by firm name and filtered by legal matter, region and language. There are no ratings and no rankings.
- **A notary fee and closing cost calculator.** It works out the legal minimum notary fee from the fee schedule in force (Decreto Ejecutivo 41457-JP, articles 74 to 76) and the taxes, registry fee and stamps on a property transfer. Every rate links to the law it comes from.
- **How to check a lawyer's license.** The two official registers, with the Spanish screens explained.
- **Embassy lists of lawyers.** Which embassies publish one and where.
- **Nine guides** on what lawyers and notaries do in Costa Rica, what the law lets them charge and when one is needed, each linked to its sources.
- **An MCP server for AI agents** at `https://lawyercr.com/mcp`: an assistant such as Claude or ChatGPT can search the firms by matter, region, language or embassy list, read an entry with its contact details and sources, and work out closing costs. Read-only, no sign-in. [lawyercr.com/agents](https://lawyercr.com/agents) explains how to connect.
- **Trust pages:** about, how firms are chosen and checked, contact, privacy, terms, how the site earns money, and sponsored listings.

## Rules for the content

1. Nothing invented. A fact about a firm comes from the firm's website. A legal fact or amount comes from a statute, a decree or an official page, linked where it is used. What cannot be verified is left out or stated as unconfirmed.
2. No praise, no ratings, no rankings.
3. Entries are firms, not people.
4. Paid placement is labeled "Sponsored". The site takes no referral fees and no share of a lawyer's fee: the bar association's ethics code and the fee decree forbid both.
5. Nothing here is legal advice, and no Costa Rican lawyer has reviewed the content.

`CLAUDE.md` has the full rules and says where each kind of content lives and how to add a firm, a guide or a page.

## Stack

Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, MDX for the guides, Vitest. Every page is prerendered; there is no database and no server-side state. Package manager: pnpm.

## Run it

```bash
pnpm install
pnpm dev          # http://localhost:3000, or: pnpm exec next dev --port 4321
pnpm test         # fee math, transfer costs, directory logic, firm data, guides, page list
pnpm lint
pnpm typecheck
pnpm build && pnpm start
```

## Where things are

| What | Where |
|---|---|
| Site name, navigation, monetization IDs, AI crawler switch | `src/site.config.ts` |
| Firms | `src/data/firms.ts` |
| Practice areas, regions, languages | `src/data/taxonomy.ts` |
| Guides | `src/content/guides/` |
| Fee scale and transfer costs | `src/lib/notary-fee.ts`, `src/lib/transfer-costs.ts` |
| MCP server: endpoint, protocol, tools, setup steps shown on `/agents` | `src/app/mcp/route.ts`, `src/lib/mcp/` |
| Every indexable page (sitemap and `llms.txt`) | `src/lib/site-pages.ts` |
| Design tokens | `src/app/globals.css` |

## Revenue

Every revenue stream is built and switched off: labeled sponsored listings, ad slots, and two affiliate links. Each is turned on by one value in `src/site.config.ts` or one field on a firm. `docs/MONETIZATION.md` lists what to sign up for and the exact lines to change. The privacy and disclosure pages read the same config, so they describe what is active.

## Documents

| File | What it is |
|---|---|
| `docs/IDEA.md` | Why this concept was chosen for the domain, and the two that were not |
| `docs/SPEC.md` | What the site is: pages, the calculator's formulas, data sources, search and revenue plans |
| `docs/PLAN.md` | The build plan and its state |
| `docs/MONETIZATION.md` | How the site earns and how to switch each stream on |
| `docs/LAUNCH.md` | What to do after launch: DNS, search consoles, unverified items, content roadmap |

## Hosting

The site is deployed on Vercel from this repository. A push to `main` deploys to production.
