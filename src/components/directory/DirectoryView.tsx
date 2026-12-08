import type { Firm } from "@/data/firm-types";
import {
  languageNames,
  practiceAreaById,
  practiceAreas,
  regionById,
  regions,
} from "@/data/taxonomy";
import { languagesInUse, type DirectoryFilter } from "@/lib/directory";
import { FirmList } from "./FirmEntry";

type Props = {
  /** Every listed firm (for the language options and the total). */
  all: readonly Firm[];
  /** The firms to show, already filtered and ordered. */
  results: readonly Firm[];
  filter: DirectoryFilter;
  /** Present in the browser; absent in the server-rendered fallback. */
  onChange?: (next: DirectoryFilter) => void;
  /** Shown when nothing matches. */
  empty?: React.ReactNode;
  /** Below `md` the selects sit behind a bar. In the browser the caller holds whether they are showing. */
  open?: boolean;
  onToggle?: () => void;
  /** The phone panel's "Show N firms" button. */
  onDone?: () => void;
};

/** The id of the bar that shows and hides the selects below `md`. */
export const FILTER_TOGGLE_ID = "filter-toggle";

const hasFilter = (filter: DirectoryFilter) =>
  Boolean(filter.matter || filter.region || filter.lang);

/** What the closed bar says is applied: "Immigration, Guanacaste, English". */
function appliedSummary(filter: DirectoryFilter, total: number): string {
  const parts = [
    filter.matter ? practiceAreaById.get(filter.matter)?.short : undefined,
    filter.region ? regionById.get(filter.region)?.short : undefined,
    filter.lang ? languageNames[filter.lang] : undefined,
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(", ") : `All ${total} firms`;
}

const barClass =
  "flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 rounded-[3px] border-[1.5px] border-muted bg-sheet px-3.5 py-2 text-left md:hidden";

/**
 * The filter controls and the list. Shared by the server-rendered fallback
 * (a plain GET form showing every firm) and the client component that
 * filters in the browser, so both look the same.
 *
 * Below `md` the three selects would fill a phone screen ahead of the first
 * firm, so they sit behind a bar that names what is applied. In the browser
 * the bar is a button; in the fallback it is a checkbox and its label, which
 * open the form with no script. From `md` up the form is always a row.
 */
export function DirectoryView({
  all,
  results,
  filter,
  onChange,
  empty,
  open = false,
  onToggle,
  onDone,
}: Props) {
  const interactive = onChange !== undefined;
  const bar = (
    <>
      <span className="min-w-0">
        <span className="label block text-[0.8125rem] leading-[1.3]">Filter</span>
        <span className="block font-display text-[1.125rem] font-semibold leading-[1.25] text-ink [font-stretch:90%]">
          {appliedSummary(filter, all.length)}
        </span>
      </span>
      <span className="font-display text-[1.0625rem] font-bold text-stamp [font-stretch:90%]">
        {open ? "Close" : "Change"}
      </span>
    </>
  );
  const languages = languagesInUse(all);
  // Controlled in the browser, plain defaults on the server.
  const bind = (key: keyof DirectoryFilter) =>
    interactive
      ? {
          value: filter[key] ?? "",
          onChange: (event: React.ChangeEvent<HTMLSelectElement>) =>
            onChange({ ...filter, [key]: event.target.value || undefined }),
        }
      : { defaultValue: filter[key] ?? "" };

  return (
    <div>
      {interactive ? (
        <button
          type="button"
          id={FILTER_TOGGLE_ID}
          className={barClass}
          aria-expanded={open}
          aria-controls="directory-filter"
          onClick={onToggle}
        >
          {bar}
        </button>
      ) : (
        <>
          <input type="checkbox" id={FILTER_TOGGLE_ID} className="peer sr-only md:hidden" />
          <label
            htmlFor={FILTER_TOGGLE_ID}
            className={`${barClass} peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-stamp`}
          >
            {bar}
          </label>
        </>
      )}
      <form
        id="directory-filter"
        action="/lawyers"
        method="get"
        className={`gap-4 rounded-[3px] border border-rule bg-sheet p-5 max-md:mt-2 md:grid md:grid-cols-[1fr_1fr_1fr_auto] md:items-end ${
          interactive ? (open ? "grid" : "hidden") : "hidden peer-checked:grid"
        }`}
        onSubmit={interactive ? (event) => event.preventDefault() : undefined}
      >
        <label className="block">
          <span className="label">Legal matter</span>
          <select name="matter" className="field mt-1" {...bind("matter")}>
            <option value="">Any matter</option>
            {practiceAreas.map((area) => (
              <option key={area.id} value={area.id}>
                {area.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="label">Office in</span>
          <select name="region" className="field mt-1" {...bind("region")}>
            <option value="">Anywhere in Costa Rica</option>
            {regions.map((region) => (
              <option key={region.id} value={region.id}>
                {region.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="label">Language</span>
          <select name="lang" className="field mt-1" {...bind("lang")}>
            <option value="">Any language</option>
            {languages.map((code) => (
              <option key={code} value={code}>
                {languageNames[code]}
              </option>
            ))}
          </select>
        </label>
        {interactive ? (
          <div className="flex flex-wrap gap-3 max-md:mt-1">
            {/* Filtering is live; on a phone this closes the panel so the list is in view again. */}
            <button type="button" className="btn grow md:hidden" onClick={onDone}>
              Show {results.length} {results.length === 1 ? "firm" : "firms"}
            </button>
            <button
              type="button"
              className={`btn btn-quiet ${hasFilter(filter) ? "" : "max-md:hidden md:invisible"}`}
              onClick={() => onChange({})}
              aria-hidden={!hasFilter(filter)}
              tabIndex={hasFilter(filter) ? 0 : -1}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <button type="submit" className="btn">
            Show firms
          </button>
        )}
      </form>

      <p className="label mt-4 md:mt-6" role="status" aria-live="polite">
        {results.length === 0 ? (
          `0 of ${all.length} firms match.`
        ) : (
          <>
            {hasFilter(filter)
              ? `${results.length} of ${all.length} firms match`
              : `${all.length} firms`}
            , A to Z{results.some((firm) => firm.sponsored) ? " after any marked Sponsored" : ""}.{" "}
            {/* Its own line on a phone, so the list does not move when a filter changes the count. */}
            <span className="max-sm:block">A listing is not a recommendation.</span>
          </>
        )}
      </p>

      <div className="mt-4 [--stamp-gap:var(--color-paper)]">
        <h2 className="sr-only">Listed firms</h2>
        {results.length > 0 ? <FirmList firms={results} /> : empty}
      </div>
    </div>
  );
}
