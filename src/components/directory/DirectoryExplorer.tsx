"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Firm } from "@/data/firm-types";
import { practiceAreaById, regionById } from "@/data/taxonomy";
import {
  MAX_NAME_QUERY,
  filterFromParams,
  findFirms,
  nameQuery,
  paramsFromFilter,
  widerFilters,
  type DirectoryFilter,
} from "@/lib/directory";
import {
  DirectoryView,
  FILTER_FORM_ID,
  FILTER_TOGGLE_ID,
  NAME_FIELD_ID,
  STATIC_FORM_ATTRIBUTE,
} from "./DirectoryView";

/** How long typing has to pause before the address is brought up to date. */
const ADDRESS_DELAY = 300;

type Choices = Omit<DirectoryFilter, "q">;

function describe(filter: DirectoryFilter): string {
  if (filter.q) return `every firm with “${filter.q}” in its name`;
  if (filter.matter) return `every firm listed for ${practiceAreaById.get(filter.matter)?.label.toLowerCase()}`;
  if (filter.region) return `every firm with an office in ${regionById.get(filter.region)?.label}`;
  return "every listed firm";
}

const find = (root: HTMLElement | null, selector: string) =>
  root?.querySelector<HTMLElement>(selector) ?? null;

/** Not a navigation: the page is the same, only its address changes. */
function setAddress(query: string) {
  try {
    window.history.replaceState(null, "", query ? `/lawyers?${query}` : "/lawyers");
  } catch {
    // Some browsers refuse when the address is rewritten too often. The list is still right.
  }
}

const withoutName = (filter: DirectoryFilter): Choices => {
  const choices = { ...filter };
  delete choices.q;
  return choices;
};

/**
 * Where the filter starts: the address, plus anything set in the
 * server-rendered form before this component replaced it. On a slow
 * connection someone can open the panel, pick a matter or start typing a
 * name before scripts arrive; that should not be thrown away.
 */
function start(address: URLSearchParams, firms: readonly Firm[]) {
  const params = new URLSearchParams(address);
  let open = false;
  let typing = false;
  const form = typeof document === "undefined" ? null : document.querySelector(`form[${STATIC_FORM_ATTRIBUTE}]`);
  if (form instanceof HTMLFormElement) {
    for (const [key, value] of new FormData(form)) {
      if (typeof value === "string" && value) params.set(key, value);
    }
    const toggle = form.parentElement?.querySelector(`#${FILTER_TOGGLE_ID}`);
    open = toggle instanceof HTMLInputElement && toggle.checked;
    typing = document.activeElement?.id === NAME_FIELD_ID;
  }
  return {
    choices: withoutName(filterFromParams(params, firms)),
    text: (params.get("q") ?? "").slice(0, MAX_NAME_QUERY),
    open,
    typing,
  };
}

/**
 * Filters the directory in the browser.
 *
 * What is chosen and typed lives here, so the list answers each keystroke.
 * The address is a copy, written a moment after typing stops (straight away
 * for a select), so a result can be bookmarked or shared. The address only
 * leads when it changes from outside: Back, a link to `/lawyers`, a pasted
 * address.
 */
export function DirectoryExplorer({ firms }: { firms: Firm[] }) {
  const address = paramsFromFilter(filterFromParams(useSearchParams(), firms));
  const [initial] = useState(() => start(new URLSearchParams(address), firms));
  const [choices, setChoices] = useState<Choices>(initial.choices);
  const [text, setText] = useState(initial.text);
  // Below `md` the selects are behind a bar; closed on arrival so the list comes first.
  const [open, setOpen] = useState(initial.open);
  const root = useRef<HTMLDivElement>(null);

  const filter: DirectoryFilter = { ...choices };
  const q = nameQuery(text);
  if (q) filter.q = q;
  const current = paramsFromFilter(filter);
  const results = findFirms(firms, filter);

  // `written` is what this component last put in the address, `seen` the
  // address at the last render. An address that is neither was set from
  // outside, so it replaces what is here. Our own write coming back is left
  // alone: by then more may have been typed.
  const [written, setWritten] = useState(address);
  const [seen, setSeen] = useState(address);
  if (address !== seen) {
    setSeen(address);
    if (address !== written) {
      const next = filterFromParams(new URLSearchParams(address), firms);
      setChoices(withoutName(next));
      setText(next.q ?? "");
      setWritten(address);
    }
  }

  // Typing: the address follows once the keys stop.
  useEffect(() => {
    if (current === written) return;
    const timer = setTimeout(() => {
      setWritten(current);
      setAddress(current);
    }, ADDRESS_DELAY);
    return () => clearTimeout(timer);
  }, [current, written]);

  // "Clear filters" and the widen buttons disappear once used. When the control
  // that was pressed is gone, hand focus to the filter instead of losing it.
  const pressed = useRef(false);

  // A select, "Clear filters" or a widen button: the address follows at once.
  const apply = (next: DirectoryFilter) => {
    const query = paramsFromFilter(next);
    setChoices(withoutName(next));
    if ((next.q ?? "") !== (q ?? "")) setText(next.q ?? "");
    setWritten(query);
    setAddress(query);
    pressed.current = true;
  };

  useEffect(() => {
    if (!pressed.current) return;
    pressed.current = false;
    const active = document.activeElement;
    const visible = (element: Element | null): element is HTMLElement =>
      element instanceof HTMLElement &&
      element.offsetParent !== null &&
      getComputedStyle(element).visibility !== "hidden";
    if (active !== document.body && visible(active)) return;
    const bar = find(root.current, `#${FILTER_TOGGLE_ID}`);
    const target = visible(bar) ? bar : find(root.current, `#${FILTER_FORM_ID} select`);
    target?.focus({ preventScroll: true });
  }, [current]);

  // Someone was typing a name in the server-rendered field when it was replaced: keep them in it.
  useEffect(() => {
    if (!initial.typing) return;
    const field = root.current?.querySelector<HTMLInputElement>(`#${NAME_FIELD_ID}`);
    field?.focus({ preventScroll: true });
    field?.setSelectionRange(field.value.length, field.value.length);
  }, [initial.typing]);

  const done = () => {
    setOpen(false);
    // The button that was pressed is gone with the panel: hand focus back to the bar.
    requestAnimationFrame(() => {
      const bar = find(root.current, `#${FILTER_TOGGLE_ID}`);
      bar?.focus({ preventScroll: true });
      bar?.scrollIntoView({ block: "nearest" });
    });
  };

  // A name that is in no listed firm is a different dead end from a combination that is empty.
  const unknownName = filter.q !== undefined && findFirms(firms, { q: filter.q }).length === 0;
  const wider = [
    ...widerFilters(filter).filter((option) => findFirms(firms, option).length > 0),
    {},
  ];

  return (
    <div ref={root}>
      <DirectoryView
        all={firms}
        results={results}
        filter={filter}
        onChange={apply}
        name={text}
        onName={(value) => setText(value.slice(0, MAX_NAME_QUERY))}
        open={open}
        onToggle={() => setOpen((value) => !value)}
        onDone={done}
        empty={
          <div className="rounded-[3px] border border-rule bg-sheet p-6">
            <p className="font-display text-[1.375rem] font-bold [font-stretch:86%] [overflow-wrap:anywhere]">
              {unknownName
                ? `No listed firm has “${filter.q}” in its name.`
                : "No listed firm matches all of those."}
            </p>
            {unknownName ? (
              <p className="mt-2 max-w-text">
                This directory lists {firms.length} firms, not every law firm in Costa Rica. Being
                absent says nothing about a firm. Listed or not,{" "}
                <Link href="/verify-a-lawyer">check that a lawyer is licensed</Link> before you hire.
              </p>
            ) : (
              <p className="mt-2 max-w-text">
                The directory is small and every entry is checked by hand, so some combinations are
                empty. Widen the search:
              </p>
            )}
            <div className="mt-4 flex flex-wrap gap-3">
              {wider.map((option) => (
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
    </div>
  );
}
