# LawyerCR: turning it into income

Everything below is built and switched off. Each stream turns on by filling in a value in `src/site.config.ts` (or, for a sponsored listing, one field on a firm in `src/data/firms.ts`) and pushing; Vercel redeploys by itself.

A new site earns very little until it has visitors, and visitors from search usually take a few months to arrive. The order below reflects that.

## The rule that shapes all of it

Costa Rican lawyers may not obtain clients through third parties (bar ethics code, article 29) and may not share fees with non-lawyers (Decreto 41457-JP, article 4). So this site never sells enquiries, never takes a commission on a case and never charges per client. A firm that paid that way would be breaking its own rules, and the site would lose the trust that makes it worth visiting. What can be sold is advertising at a flat price, labeled as advertising. That is what is built.

## Before switching anything on

- [x] Create the mailbox `hello@lawyercr.com`, or change `contactEmail` in `src/site.config.ts`. It is printed on the trust pages, and it is where firms will write to correct or remove a listing.
- [ ] Read the Privacy, Terms and Disclosure pages and adjust them to your situation. They are sensible starting points, not legal advice. The terms name no governing law; add one if you want it.
- [ ] Read the guides before promoting the site, ideally with a Costa Rican lawyer. The site says plainly that no lawyer has reviewed it; if one does, change that sentence on `/about` and `/how-we-work`.
- The Vercel team is on the Pro plan, so commercial use is covered.

## 1. Sponsored listings (the main stream)

`/advertise` describes it: a firm's entry is shown first in the directory and in every practice-area and region page it matches, with a "Sponsored" stamp, for a fixed period at a flat fee. It buys no better place in what AI agents get from the MCP server; `/advertise` says so. The entry shows the same facts as every other one. No price is printed on the page; set one when the site has traffic figures to show.

To switch one on, add a `sponsored` block to the firm in `src/data/firms.ts`:

```ts
sponsored: { since: "2027-03-01", paidThrough: "2027-08-31" },
```

What then happens by itself: the firm moves to the top of the lists it matches on the website (in the answers the MCP server gives to AI agents it keeps its alphabetical place and is flagged `sponsored: true`), the stamp appears, its website link gets `rel="sponsored nofollow"`, the directory's status line says that sponsored listings come first, and `/disclosure` changes from "Not active" to "Active". `paidThrough` is a note for you; nothing removes the listing on that date, so delete the block when the period ends.

Worth offering to: firms already listed whose practice pages get the most visits (see Vercel Analytics once there is traffic), and firms that advertise to foreigners elsewhere, such as in expat publications and relocation sites. Start with the practice areas this audience searches for most: real estate, immigration and company formation.

Do not sell: position without the label, a "recommended" or "top" badge, links without `rel="sponsored"`, or anything priced per enquiry. The components do not offer these, on purpose.

## 2. Affiliate programs

| Program | Covers | Join at | Commission and cookie | Goes in `site.config.ts` as |
|---|---|---|---|---|
| Wise | International money transfers, for the deposit and price of a property | https://wise.com/gb/affiliate-program | Not confirmed on the program's own page; check on signup | `monetization.wiseAffiliateUrl` (the full tracking link Wise gives you) |
| SafetyWing | Travel medical insurance, relevant to the remote-worker application | https://safetywing.com/ambassador | Not confirmed on the program's own page; check on signup | `monetization.safetywingReferenceId` (your reference ID only) |

Links are already on these pages, pointing at the plain product pages until an ID is set:

| Page | Links |
|---|---|
| `/guides/lawyer-to-buy-property-costa-rica` | `wise` |
| `/guides/lawyer-for-costa-rica-residency` | `safetywing-nomad-insurance` |

Each of those guides already prints the disclosure line above its text, and `/disclosure` lists both programs and changes to "Active" when an ID is set. Every commercial link on the site comes from `src/data/affiliates.ts` and is rendered by `src/components/AffiliateLink.tsx` with `rel="sponsored nofollow noopener"`. To add a product, add it to that file, use `<AffiliateLink id="...">` in a guide, and list the id in the guide's `affiliates` field in `src/content/guides/registry.ts` (a test fails if the two disagree).

Two links is deliberate. This audience comes for legal information, and a guide crowded with offers reads as a sales page. Add a program only where the guide already tells the reader they need that kind of service.

## 3. Display ads (when the site has steady traffic)

- Ad positions exist at: the middle and end of a guide (`guide-mid`, `guide-end`), below the directory results (`directory-end`) and below the calculator's explanation (`calculator-end`). They render nothing until IDs are set, and reserve their space when on so the page does not jump. There is no ad above the steps on `/verify-a-lawyer` and none between the calculator's inputs and its result.
- Apply to Google AdSense once the content has been live a few weeks and there is consistent traffic. Reviewers look for original content and the About, Contact and Privacy pages, which are in place.
- Set `monetization.adsenseClient` to your publisher ID (`ca-pub-...`) and put one ad unit ID per position in `monetization.adsenseSlots`. `/ads.txt` answers 404 today and starts serving the correct line by itself. The privacy page adds its advertising section by itself.
- [ ] **Before ads go live for visitors in the EU, the UK or Switzerland**, add a consent banner from a Google-certified provider and update the Privacy page. This is not built, because nothing on the site needs consent today: Vercel Web Analytics sets no cookies.
- Legal content draws ads from law firms and relocation services. Check what appears next to the directory: an ad for a firm beside a list that promises no recommendations can confuse readers. If it does, leave `directory-end` empty and keep ads to the guides.

## 4. Newsletter

Not included at launch. Worth adding only once returning visitors show up in the analytics; a list of changes to fees and residency rules would be the reason to subscribe.

## 5. Links from other sites

The pages most likely to be linked to are the notary fee calculator (nothing else works the fee out from the decree and shows the article for each step), the license-check walkthrough, and the page of embassy lists. Honest ways to help that along:

- Tell the embassies whose lists are indexed on `/official-lists` that the page exists and ask them to report errors. Do not ask for a link.
- Answer questions about notary fees and closing costs in expat forums with the calculation itself, and cite the calculator only where it answers the question.
- Tell each listed firm that it is listed, with the link to its entry and the correction route. Some will link to it; all of them will check their facts, which improves the data.

## What will move the numbers

1. **More verified firms.** The directory is the reason to come back, and a region or practice page appears only when three firms match. The Caribbean coast and the northern zone have too few listed firms for a page of their own. `docs/LAUNCH.md` has leads.
2. **The guides in the roadmap that sit next to a transaction**: who pays closing costs, buying through a company, residency categories compared. These are the pages where a reader is about to hire someone.
3. **Search Console from day one.** After DNS is live, verify the domain and submit the sitemap, then watch which queries the calculator and the license-check page appear for, and write for those.
4. **Recheck dates.** Every entry shows the date it was last read. Reread each firm's site at least twice a year and update `lastVerified`; stale stamps undo the site's main claim.
