"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  calculate,
  inputFromParams,
  paramsFromInput,
  type CalculatorInput,
} from "@/lib/notary-fee";
import { CalculatorView } from "./CalculatorView";

/** Recalculates as the visitor types and keeps the inputs in the URL so a result can be shared. */
export function NotaryFeeCalculator() {
  const params = useSearchParams();
  const [input, setInput] = useState<CalculatorInput>(() => inputFromParams(params));
  const [copied, setCopied] = useState(false);

  const update = (patch: Partial<CalculatorInput>) => {
    const next = { ...input, ...patch };
    setInput(next);
    setCopied(false);
    const query = paramsFromInput(next);
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const outcome = calculate(input);

  return (
    <CalculatorView
      input={input}
      outcome={outcome}
      onChange={update}
      actions={
        outcome.ok ? (
          <p className="mt-4 flex flex-wrap items-center gap-3">
            <button type="button" className="btn btn-quiet" onClick={copyLink}>
              Copy a link to this result
            </button>
            <span role="status" className="label">
              {copied ? "Link copied." : ""}
            </span>
          </p>
        ) : null
      }
    />
  );
}
