/** Formatting helpers. Pure functions, no React, no clock. */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2026-12-07" -> "7 Dec 2026". Parsed by hand so no timezone can shift the day. */
export function formatDate(iso: string, style: "short" | "long" = "short"): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  const [, year, month, day] = match;
  const names = style === "long" ? MONTHS_LONG : MONTHS;
  return `${Number(day)} ${names[Number(month) - 1]} ${year}`;
}

/** "a", "a and b", "a, b and c". */
export function joinList(items: readonly string[], conjunction = "and"): string {
  if (items.length <= 1) return items.join("");
  if (items.length === 2) return `${items[0]} ${conjunction} ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} ${conjunction} ${items[items.length - 1]}`;
}

const crc = new Intl.NumberFormat("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
const usd = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** 1178750 -> "₡1,178,750"; 294687.5 -> "₡294,687.50". */
export function formatColones(amount: number): string {
  const rounded = Math.round(amount * 100) / 100;
  const hasCents = !Number.isInteger(rounded);
  return `₡${hasCents ? usd.format(rounded) : crc.format(rounded)}`;
}

/** 2345.6 -> "US$2,345.60". */
export function formatDollars(amount: number): string {
  return `US$${usd.format(Math.round(amount * 100) / 100)}`;
}

/** 0.0125 -> "1.25%". */
export function formatRate(rate: number): string {
  return `${Number((rate * 100).toFixed(3))}%`;
}

/** The newest ISO date in a list. */
export function latestDate(dates: readonly string[]): string {
  return dates.reduce((latest, d) => (d > latest ? d : latest), dates[0] ?? "");
}
