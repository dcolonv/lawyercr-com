import type { Firm } from "@/data/firm-types";
import {
  languageNames,
  practiceAreaById,
  practiceAreas,
  regionById,
  regions,
} from "@/data/taxonomy";
import { MAX_NAME_QUERY, languagesInUse, type DirectoryFilter } from "@/lib/directory";
import { FirmList } from "./FirmEntry";

type Props = {
  /** Every listed firm (for the language options and the total). */
  all: readonly Firm[];
  /** The firms to show, already filtered and ordered. */
  results: readonly Firm[];
  filter: DirectoryFilter;
  /** Present in the browser; absent in the server-rendered fallback. */
  onChange?: (next: DirectoryFilter) => void;
  /** The name field's text exactly as typed; `filter.q` is the tidied copy the list is filtered by. */
  name?: string;
  onName?: (text: string) => void;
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
export const FILTER_FORM_ID = "directory-filter";
export const NAME_FIELD_ID = "firm-name";
/** Marks the server-rendered form, so the browser can pick up what was set in it before scripts ran. */
export const STATIC_FORM_ATTRIBUTE = "data-static-filter";

const hasFilter = (filter: DirectoryFilter) =>
  Boolean(filter.q || filter.matter || filter.region || filter.lang);

/**
 * What the closed bar says the selects are set to: "Immigration, Guanacaste,
 * English". The typed name is not repeated here; it is in its field, just above.
 */
function appliedSummary(filter: DirectoryFilter, total: number): string {
  const parts = [
    filter.matter ? practiceAreaById.get(filter.matter)?.short : undefined,
    filter.region ? regionById.get(filter.region)?.short : undefined,
    filter.lang ? languageNames[filter.lang] : undefined,
  ].filter(Boolean);
  if (parts.length > 0) return parts.join(", ");
  return filter.q ? "Any matter, region or language" : `All ${total} firms`;
}

const barClass =
  "flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 rounded-[3px] border-[1.5px] border-muted bg-sheet px-3.5 py-2 text-left md:hidden";

/**
 * The name field, the filter controls and the list. Shared by the
 * server-rendered fallback (a plain GET form showing every firm) and the
 * client component that filters in the browser, so both look the same.
 *
 * Below `md` the three selects would fill a phone screen ahead of the first
 * firm, so they sit behind a bar that names what is applied. In the browser
 * the bar is a button; in the fallback it is a checkbox and its label, which
 * open the form with no script. The name field stays in view above the bar:
 * it is one line, and looking a firm up by name should not take a tap first.
 * From `md` up everything is one sheet of two rows: the name field with
 * "Clear filters" at the far end, then the three selects. Four fields in one
 * row cut off what the selects say ("Anywhere in Costa R").
 */
export function DirectoryView({
  all,
  results,
  filter,
  onChange,
  empty,
  name = "",
  onName,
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
    <div data-directory="">
      <div
        role="search"
        aria-label="Listed firms"
        className="md:grid md:grid-cols-3 md:items-end md:gap-4 md:rounded-[3px] md:border md:border-rule md:bg-sheet md:p-5"
      >
        <div className="md:col-span-2 md:col-start-1 md:row-start-1 md:max-w-[24rem] lg:col-span-1 lg:max-w-none">
          <label htmlFor={NAME_FIELD_ID} className="label max-md:sr-only">
            Firm name
          </label>
          <div className="relative md:mt-1">
            <input
              id={NAME_FIELD_ID}
              name="q"
              form={FILTER_FORM_ID}
              type="text"
              role="searchbox"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={MAX_NAME_QUERY}
              placeholder="Search by firm name"
              className={`field ${interactive && name ? "pr-[4.25rem]" : ""}`}
              {...(onName
                ? {
                    value: name,
                    onChange: (event: React.ChangeEvent<HTMLInputElement>) => onName(event.target.value),
                    onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => {
                      // The list is already filtered, so Enter or a phone's Search key goes to it:
                      // focus moves to the list's heading, which puts the phone keyboard away and
                      // leaves the next Tab on the first result.
                      if (event.key === "Enter") {
                        const list = event.currentTarget
                          .closest("[data-directory]")
                          ?.querySelector<HTMLElement>("[data-results]");
                        if (list) list.focus({ preventScroll: true });
                        else event.currentTarget.blur();
                      }
                      if (event.key === "Escape" && name) onName("");
                    },
                  }
                : { defaultValue: "" })}
            />
            {onName && name ? (
              <button
                type="button"
                className="absolute inset-y-0 right-0 cursor-pointer rounded-[3px] px-3 font-display text-[1.0625rem] font-bold text-stamp [font-stretch:90%]"
                onClick={(event) => {
                  // This button goes when the field empties, so the field takes the focus.
                  event.currentTarget.parentElement?.querySelector("input")?.focus();
                  onName("");
                }}
              >
                Clear<span className="sr-only"> the firm name</span>
              </button>
            ) : null}
          </div>
        </div>
        {interactive ? (
          <button
            type="button"
            id={FILTER_TOGGLE_ID}
            className={`${barClass} max-md:mt-2`}
            aria-expanded={open}
            aria-controls={FILTER_FORM_ID}
            onClick={onToggle}
          >
            {bar}
          </button>
        ) : (
          <>
            <input type="checkbox" id={FILTER_TOGGLE_ID} className="peer sr-only md:hidden" />
            <label
              htmlFor={FILTER_TOGGLE_ID}
              className={`${barClass} max-md:mt-2 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-stamp`}
            >
              {bar}
            </label>
          </>
        )}
        {/* From `md` the form is not a box of its own: its fields are the sheet's second row. */}
        <form
          id={FILTER_FORM_ID}
          action="/lawyers"
          method="get"
          className={`max-md:mt-2 max-md:gap-4 max-md:rounded-[3px] max-md:border max-md:border-rule max-md:bg-sheet max-md:p-5 md:contents ${
            interactive ? (open ? "max-md:grid" : "max-md:hidden") : "max-md:hidden max-md:peer-checked:grid"
          }`}
          onSubmit={interactive ? (event) => event.preventDefault() : undefined}
          {...(interactive ? {} : { [STATIC_FORM_ATTRIBUTE]: "" })}
        >
          <label className="block md:row-start-2">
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
          <label className="block md:row-start-2">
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
          <label className="block md:row-start-2">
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
            <div className="flex flex-wrap gap-3 max-md:mt-1 md:col-start-3 md:row-start-1 md:justify-self-end">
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
            <button type="submit" className="btn md:col-start-3 md:row-start-1 md:justify-self-end">
              Show firms
            </button>
          )}
        </form>
      </div>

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
        {/* Takes focus when Enter is pressed in the name field. */}
        <h2 className="sr-only" tabIndex={-1} data-results="">
          Listed firms
        </h2>
        {results.length > 0 ? <FirmList firms={results} scope="all" /> : empty}
      </div>
    </div>
  );
}
