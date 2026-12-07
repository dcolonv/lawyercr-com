import Link from "next/link";
import { firms } from "@/data/firms";
import { practiceAreaById, regionById } from "@/data/taxonomy";
import { listPages } from "@/lib/directory";

/** Links to every practice-area and region page that exists, with how many firms each holds. */
export function BrowseLinks({ current }: { current?: string }) {
  const pages = listPages(firms);
  const practice = pages.filter((page) => page.kind === "practice");
  const region = pages.filter((page) => page.kind === "region");
  const item = (slug: string, label: string, count: number) => (
    <li key={slug} className="flex items-baseline justify-between gap-4 border-b border-rule py-2">
      {slug === current ? (
        <span aria-current="page" className="font-display font-bold [font-stretch:90%]">
          {label}
        </span>
      ) : (
        <Link href={`/lawyers/${slug}`} className="font-display font-bold [font-stretch:90%]">
          {label}
        </Link>
      )}
      <span className="label num shrink-0">
        {count} {count === 1 ? "firm" : "firms"}
      </span>
    </li>
  );
  return (
    <div className="grid gap-x-12 gap-y-8 md:grid-cols-[2fr_1fr]">
      <div>
        <h3>By legal matter</h3>
        <ul className="mt-3 grid gap-x-10 sm:grid-cols-2">
          {practice.map((page) => item(page.slug, practiceAreaById.get(page.slug)?.label ?? page.slug, page.count))}
        </ul>
      </div>
      <div>
        <h3>By region</h3>
        <ul className="mt-3">
          {region.map((page) => item(page.slug, regionById.get(page.slug)?.label ?? page.slug, page.count))}
        </ul>
      </div>
    </div>
  );
}
