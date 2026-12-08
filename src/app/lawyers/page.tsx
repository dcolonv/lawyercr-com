import { Suspense } from "react";
import { AdSlot } from "@/components/AdSlot";
import { BrowseLinks } from "@/components/directory/BrowseLinks";
import { DirectoryExplorer } from "@/components/directory/DirectoryExplorer";
import { DirectoryView } from "@/components/directory/DirectoryView";
import { ListingNotes } from "@/components/directory/ListingNotes";
import { JsonLd } from "@/components/JsonLd";
import { Container, PageHeader } from "@/components/Page";
import { CheckedStamp } from "@/components/Stamp";
import { firms } from "@/data/firms";
import { sortFirms } from "@/lib/directory";
import { latestDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbs, firmList, graph } from "@/lib/structured-data";

const title = "Law firms in Costa Rica";
const path = "/lawyers";
const trail = [
  { href: "/", label: "Home" },
  { href: path, label: "Find a lawyer" },
];

export const metadata = pageMetadata({
  title: "Law firms in Costa Rica: a checked directory",
  description: `A directory of ${firms.length} law firms in Costa Rica you can filter by legal matter, region and language. Each listing is read on the firm’s own site and dated.`,
  path,
});

export default function LawyersPage() {
  const all = sortFirms(firms);
  return (
    <>
      {/* Kept short: on a phone everything above the list is a scroll before the first firm. */}
      <PageHeader
        title={title}
        trail={trail}
        corner={<CheckedStamp date={latestDate(firms.map((firm) => firm.lastVerified))} />}
        lead={`${firms.length} law firms and law offices, each read on its own website and dated.`}
      />
      <Container className="pb-6">
        {/* The filter reads the URL in the browser. Until it loads, and for
            anything that does not run scripts, the full list is the page. */}
        <Suspense fallback={<DirectoryView all={all} results={all} filter={{}} />}>
          <DirectoryExplorer firms={all} />
        </Suspense>
      </Container>
      <Container className="space-y-14 py-10">
        <section aria-labelledby="browse">
          <h2 id="browse">Browse the directory</h2>
          <p className="mt-3 max-w-text">
            Each of these pages lists the matching firms and explains what that kind of work
            involves in Costa Rica and what the law says it costs.
          </p>
          <div className="mt-6">
            <BrowseLinks />
          </div>
        </section>
        <ListingNotes />
        <AdSlot name="directory-end" />
      </Container>
      <JsonLd data={graph(breadcrumbs(trail), firmList(title, path, all))} />
    </>
  );
}
