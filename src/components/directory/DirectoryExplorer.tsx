"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Firm } from "@/data/firm-types";
import { practiceAreaById, regionById } from "@/data/taxonomy";
import {
  filterFromParams,
  findFirms,
  paramsFromFilter,
  widerFilters,
  type DirectoryFilter,
} from "@/lib/directory";
import { DirectoryView, FILTER_TOGGLE_ID } from "./DirectoryView";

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
  // Below `md` the selects are behind a bar; closed on arrival so the list comes first.
  const [open, setOpen] = useState(false);

  const done = () => {
    setOpen(false);
    // The button that was pressed is gone with the panel: hand focus back to the bar.
    requestAnimationFrame(() => {
      const bar = document.getElementById(FILTER_TOGGLE_ID);
      bar?.focus({ preventScroll: true });
      bar?.scrollIntoView({ block: "nearest" });
    });
  };

  // "Clear filters" and the widen buttons disappear once used. When the control
  // that was pressed is gone, hand focus to the filter instead of losing it.
  const changed = useRef(false);

  const apply = (next: DirectoryFilter) => {
    const query = paramsFromFilter(next);
    router.replace(query ? `/lawyers?${query}` : "/lawyers", { scroll: false });
    changed.current = true;
  };

  const applied = paramsFromFilter(filter);
  useEffect(() => {
    if (!changed.current) return;
    changed.current = false;
    const active = document.activeElement;
    const visible = (element: Element | null): element is HTMLElement =>
      element instanceof HTMLElement &&
      element.offsetParent !== null &&
      getComputedStyle(element).visibility !== "hidden";
    if (active !== document.body && visible(active)) return;
    const bar = document.getElementById(FILTER_TOGGLE_ID);
    const target = visible(bar) ? bar : document.querySelector("#directory-filter select");
    if (target instanceof HTMLElement) target.focus({ preventScroll: true });
  }, [applied]);

  return (
    <DirectoryView
      all={firms}
      results={results}
      filter={filter}
      onChange={apply}
      open={open}
      onToggle={() => setOpen((value) => !value)}
      onDone={done}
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
