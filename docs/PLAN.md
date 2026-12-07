# LawyerCR: execution plan

Built from [SPEC.md](SPEC.md). Each milestone ends with the site building, a commit, and a push. Tick items as they are finished; this file is how an interrupted run knows where to pick up.

Research inputs (outside the repository, in the session scratchpad while the run is live): verified firm entries in three JSON files, and three fact sheets with sources for the guides. Everything used from them ends up in `src/data/` and in the guides with its source link.

## M0 · Scaffold
- [x] Scaffold with `npx create-next-app@latest` into the repository; untouched scaffold builds
- [x] Install the companion skills (`install_skills.py`); `skills-lock.json` present
- [x] Read the bundled framework docs listed in the build guide, then the React companion skills
- [x] `agent-browser` CLI available; `next dev` running and `next-dev-loop` preflight passes
- [x] `src/site.config.ts` with name, `https://lawyercr.com`, language, nav, empty monetization IDs
- [x] Remove scaffold leftovers; `CLAUDE.md` with project conventions
- [x] Commit: scaffold

## M1 · Identity and layout
- [x] Theme tokens (paper, ink, stamp violet; Archivo and Literata) in `globals.css`
- [x] Header with wordmark and nav, footer with the not-a-law-firm line, page container, article layout
- [x] Favicon, app icon, Open Graph image
- [x] Commit: layout and identity

## M2 · Core features
- [x] `src/data/taxonomy.ts` (practice areas, regions, languages) and `src/data/firms.ts` from the verified research files, spot-checked against the firms' sites
- [x] `src/lib/directory.ts` (filter, order, counts) with tests; data integrity test
- [x] `/lawyers` with client filters, URL state and the full list as the server-rendered fallback
- [x] `/lawyers/[slug]` practice and region pages with their own explanations
- [x] `src/lib/notary-fee.ts` with tests covering every worked example and edge case in the spec
- [x] `/notary-fee-calculator` UI, explanation, worked examples and questions; property transfer tax, registry fee and stamps added (`src/lib/transfer-costs.ts`, tested)
- [x] Home page: the fill-in-the-blank search sentence, license check and calculator
- [x] Verified in the running app with `next-dev-loop`, and by hand against a worked example
- [x] Commit: directory and calculator work

## M3 · Content
- [x] Guide loading, guide template, `/guides` hub
- [x] `/verify-a-lawyer`
- [x] `/official-lists`
- [x] Guide: Lawyer or notary in Costa Rica: who does what
- [x] Guide: How lawyer fees work in Costa Rica
- [x] Guide: Do you need a lawyer to buy property in Costa Rica?
- [x] Guide: Do you need a lawyer for Costa Rica residency?
- [x] Guide: Setting up a company in Costa Rica: where a lawyer comes in
- [x] Guide: Power of attorney in Costa Rica
- [x] Guide: Apostilles and official translations for Costa Rica
- [x] Guide: How to choose a lawyer in Costa Rica
- [x] Guide: How to complain about a lawyer or notary in Costa Rica
- [x] Internal links between guides, the directory and the tools
- [x] Commit: launch content

## M4 · Monetization plumbing
- [x] Affiliate registry and `AffiliateLink`; disclosure component on pages with links
- [x] `AdSlot` in the agreed positions, rendering nothing while unconfigured; `ads.txt` route
- [x] Sponsored-listing support in the directory (label, `rel`, ordering), off for every firm
- [x] `/advertise`
- [x] Commit: monetization ready, switched off

## M5 · Trust and search
- [x] About, How we work (listing criteria, corrections and removal, editorial policy), Contact, Privacy, Terms, Disclosure
- [x] `seo` and `seo-geo` companion skills read; per-page titles, descriptions, canonicals and share image; sitemap, robots, RSS, JSON-LD, `llms.txt`
- [x] Redirects from the four old URLs
- [x] Unknown addresses return 404, including unknown slugs under `/lawyers/` and `/guides/`
- [x] Analytics component
- [x] Commit: trust pages and search plumbing

## M6 · Verify
- [ ] `lint`, tests, `build` pass; route table has no unintended dynamic pages
- [ ] `site_check.py` against the local production server: no errors, warnings resolved or explained
- [ ] Lighthouse `seo` and `agentic-browsing` run on home, directory, a practice page and a guide; `seo-audit` worked through; defects fixed, not-measured items moved to LAUNCH.md
- [ ] AI crawlers get status 200 and the main content in the HTML; `/llms.txt` answers and lists real pages
- [ ] Interface code reviewed with `web-design-guidelines`; findings fixed
- [ ] Site opened with `agent-browser`: directory filtered and calculator used with real input, desktop and phone sizes, screenshots reviewed, no console errors
- [ ] README rewritten for this project
- [ ] Commit and push: ready to deploy

## M7 · Publish
- [ ] Vercel project created and linked; repository connected
- [ ] Production deployment succeeded
- [ ] `site_check.py` against the production alias: no errors
- [ ] Domain and `www` attached; DNS records obtained
- [ ] Web Analytics enabled

## M8 · Hand off
- [ ] `docs/MONETIZATION.md`
- [ ] `docs/LAUNCH.md` with live URL, DNS records, what to do next, content roadmap
- [ ] Final commit pushed; Git-triggered deployment confirmed
