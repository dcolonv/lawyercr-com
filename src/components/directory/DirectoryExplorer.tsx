"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { Firm } from "@/data/firm-types";
import { practiceAreaById, regionById } from "@/data/taxonomy";
import {
  filterFromParams,
  findFirms,
  paramsFromFilter,
  widerFilters,
  type DirectoryFilter,
} from "@/lib/directory";
import { DirectoryView } from "./DirectoryView";

function describe(filter: DirectoryFilter): string {
  if (filter.matter) return `every firm listed for ${practiceAreaById.get(filter.matter)?.label.toLowerCase()}`;
  if (filter.region) return `every firm with an office in ${regionById.get(filter.region)?.label}`;
  return "every listed firm";
}

/** Filters the directory in the browser and keeps the choice in the URL. */
export function DirectoryExplorer({ firms }: { firms: Firm[] }) {
  const router = useRouter();
  const filter = filterFromParams(useSearchParams(), firms);
  const results = findFirms(firms, filter);

  const apply = (next: DirectoryFilter) => {
    const query = paramsFromFilter(next);
    router.replace(query ? `/lawyers?${query}` : "/lawyers", { scroll: false });
  };

  return (
    <DirectoryView
      all={firms}
      results={results}
      filter={filter}
      onChange={apply}
      empty={
        <div className="rounded-[3px] border border-rule bg-sheet p-6">
          <p className="font-display text-[1.375rem] font-bold [font-stretch:86%]">
            No listed firm matches all of those.
          </p>
          <p className="mt-2 max-w-text">
            The directory is small and every entry is checked by hand, so some combinations are
            empty. Widen the search:
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {[...widerFilters(filter), {}].map((option) => (
              <button
                key={paramsFromFilter(option) || "all"}
                type="button"
                className="btn btn-quiet"
                onClick={() => apply(option)}
              >
                Show {describe(option)}
              </button>
            ))}
          </div>
        </div>
      }
    />
  );
}
