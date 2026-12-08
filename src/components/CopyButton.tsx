"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Copies `text` exactly as given. The button says what happened for two
 * seconds, and a status line says it to a screen reader. Where the browser
 * refuses (an old browser, a page not served over https), it says to copy by
 * hand: the text is on the page next to the button.
 */
export function CopyButton({
  text,
  label = "Copy",
  what,
  className = "",
}: {
  text: string;
  label?: string;
  /** What is copied, for a screen reader: "Copy address". Leave out when `label` already says it. */
  what?: string;
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let next: "copied" | "failed" = "copied";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      next = "failed";
    }
    setState(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), next === "copied" ? 2000 : 4000);
  }

  return (
    <button type="button" onClick={copy} className={`copy-button ${className}`} data-state={state}>
      {state === "failed" ? (
        <span aria-hidden="true">Select and copy</span>
      ) : (
        // Both words share one cell, so the button keeps its width when the word changes.
        <span className="grid justify-items-center">
          <span className={`[grid-area:1/1] ${state === "idle" ? "" : "invisible"}`}>{label}</span>
          <span className={`[grid-area:1/1] ${state === "copied" ? "" : "invisible"}`} aria-hidden="true">
            Copied
          </span>
        </span>
      )}
      {what && state === "idle" ? <span className="sr-only"> {what}</span> : null}
      <span role="status" className="sr-only">
        {state === "copied" ? "Copied" : state === "failed" ? "Could not copy. Select the text and copy it." : ""}
      </span>
    </button>
  );
}
