/** "Lawyer" in ink with "CR" set in a stamp frame. Text, so it scales and is read aloud as one name. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span
      translate="no"
      className={`inline-flex items-center gap-1.5 font-display text-[1.5rem] font-extrabold leading-none tracking-tight text-ink [font-stretch:82%] ${className}`}
    >
      <span>Lawyer</span>
      <span className="rounded-[3px] border-2 border-stamp px-1 pb-0.5 pt-1 text-[0.82em] text-stamp">
        CR
      </span>
    </span>
  );
}
