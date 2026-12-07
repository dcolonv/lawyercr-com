import type { Firm } from "@/data/firm-types";
import { languageNames, practiceAreas, regions } from "@/data/taxonomy";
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
};

const hasFilter = (filter: DirectoryFilter) =>
  Boolean(filter.matter || filter.region || filter.lang);

/**
 * The filter controls and the list. Shared by the server-rendered fallback
 * (a plain GET form showing every firm) and the client component that
 * filters in the browser, so both look the same.
 */
export function DirectoryView({ all, results, filter, onChange, empty }: Props) {
  const interactive = onChange !== undefined;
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
      <form
        action="/lawyers"
        method="get"
        className="grid gap-4 rounded-[3px] border border-rule bg-sheet p-5 md:grid-cols-[1fr_1fr_1fr_auto] md:items-end"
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
          <button
            type="button"
            className={`btn btn-quiet ${hasFilter(filter) ? "" : "invisible"}`}
            onClick={() => onChange({})}
            aria-hidden={!hasFilter(filter)}
            tabIndex={hasFilter(filter) ? 0 : -1}
          >
            Clear filters
          </button>
        ) : (
          <button type="submit" className="btn">
            Show firms
          </button>
        )}
      </form>

      <p className="label mt-6" role="status" aria-live="polite">
        {hasFilter(filter)
          ? `${results.length} of ${all.length} listed firms match.`
          : `${all.length} firms listed.`}{" "}
        In alphabetical order
        {results.some((firm) => firm.sponsored) ? ", after any listing marked Sponsored" : ""}. A
        listing is not a recommendation.
      </p>

      <div className="mt-4 [--stamp-gap:var(--color-paper)]">
        <h2 className="sr-only">Listed firms</h2>
        {results.length > 0 ? <FirmList firms={results} /> : empty}
      </div>
    </div>
  );
}
