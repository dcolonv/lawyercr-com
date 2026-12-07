import { formatDate } from "@/lib/format";

/** The date something was last checked against its source, as a stamp impression. */
export function CheckedStamp({ date, className = "" }: { date: string; className?: string }) {
  return (
    <span className={`stamp ${className}`}>
      <span className="sr-only">Last </span>checked{" "}
      <time dateTime={date} className="ml-[0.35em]">
        {formatDate(date)}
      </time>
    </span>
  );
}

/** Marks a paid placement. Same shape as the checked stamp, in ink. */
export function SponsoredStamp() {
  return <span className="stamp !text-ink">Sponsored</span>;
}
