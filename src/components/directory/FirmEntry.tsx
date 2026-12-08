"use client";

// A client module on purpose, though nothing here keeps state. A server page
// that renders <FirmList> then sends the firms as data and this file draws
// them, in the HTML and again in the browser. Without the boundary the page
// carried every drawn entry twice (once as HTML, once in the payload React
// starts from), which made the directory about twice as heavy.
import { memo } from "react";
import type { Firm } from "@/data/firm-types";
import { languageNames, practiceAreaById } from "@/data/taxonomy";
import { isSponsored, officeCities } from "@/lib/directory";
import { displayUrl, formatDate, joinList } from "@/lib/format";
import { SponsoredStamp } from "@/components/Stamp";
import { ContactMenu } from "./ContactMenu";

const names = (codes: readonly string[]) => codes.map((code) => languageNames[code] ?? code);

/** Short lists are named; long ones are counted, so one entry does not fill the page. */
function abroad(countries: readonly string[] | undefined): string {
  if (!countries || countries.length === 0) return "";
  if (countries.length > 6) return `. Part of a firm with offices in ${countries.length} other countries.`;
  return `. Also has offices in ${joinList(countries)}.`;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-6 sm:grid-cols-[9.5rem_1fr]">
      <dt className="label pt-[0.2em]">{label}</dt>
      <dd className="min-w-0 break-words">{children}</dd>
    </div>
  );
}

/**
 * One firm as a register entry: labelled facts, each read on the firm’s own
 * site. Used by the static lists and by the filter alike. Memoized: while a
 * name is typed into the filter the list is redrawn on every key, and an
 * entry that stays in it has nothing to redo.
 */
export const FirmEntry = memo(function FirmEntry({ firm, scope }: { firm: Firm; scope: string }) {
  const sponsored = isSponsored(firm);
  return (
    <li id={firm.id} className="border-t border-rule py-7 first:border-t-0 first:pt-2">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <h3 className="text-[1.625rem]">{firm.name}</h3>
          <p className="label mt-1">
            Checked <time dateTime={firm.lastVerified}>{formatDate(firm.lastVerified)}</time>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {sponsored ? <SponsoredStamp /> : null}
          <ContactMenu firm={firm} scope={scope} />
        </div>
      </div>
      <p className="mt-3 max-w-text">{firm.summary}</p>
      <dl className="mt-4 space-y-1.5 text-[1.0625rem] leading-[1.5]">
        <Field label="Offices">
          {firm.offices.length > 0
            ? joinList(officeCities(firm))
            : "No office address on the firm’s website"}
          {abroad(firm.otherCountries)}
        </Field>
        <Field label="Works on">
          {firm.practiceAreas.map((id) => practiceAreaById.get(id)?.short ?? id).join(", ")}
        </Field>
        <Field label="Languages">
          {firm.siteLanguages.length > 0
            ? `Website in ${joinList(names(firm.siteLanguages))}.`
            : ""}
          {firm.statedLanguages.length > 0
            ? ` Says it works in ${joinList(names(firm.statedLanguages))}.`
            : ""}
        </Field>
        {firm.founded ? <Field label="Founded">{firm.founded}, according to the firm.</Field> : null}
        {firm.listedIn && firm.listedIn.length > 0 ? (
          <Field label="Also listed in">
            {firm.listedIn.map((listing, index) => (
              <span key={listing.url}>
                {index > 0 ? ", " : ""}
                <a href={listing.url} target="_blank" rel="noopener">
                  {listing.label}
                </a>
              </span>
            ))}
          </Field>
        ) : null}
        <Field label="Website">
          <a
            href={firm.website}
            target="_blank"
            rel={sponsored ? "sponsored nofollow noopener" : "noopener"}
            className="-my-1 inline-block py-1 font-display font-bold [font-stretch:90%]"
          >
            {displayUrl(firm.website)}
          </a>
        </Field>
        <Field label="Facts read at">
          {firm.sources.map((source, index) => (
            <span key={source}>
              {index > 0 ? ", " : ""}
              <a href={source} target="_blank" rel="nofollow noopener" className="text-muted">
                {displayUrl(source)}
              </a>
            </span>
          ))}
        </Field>
      </dl>
    </li>
  );
});

/** `scope` is a short name for the list, unique among the site's lists (see `ContactMenu`). */
export function FirmList({ firms, scope }: { firms: readonly Firm[]; scope: string }) {
  return (
    <ul>
      {firms.map((firm) => (
        <FirmEntry key={firm.id} firm={firm} scope={scope} />
      ))}
    </ul>
  );
}
