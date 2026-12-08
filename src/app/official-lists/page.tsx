import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Container, NotLegalAdvice, PageHeader } from "@/components/Page";
import { CheckedStamp } from "@/components/Stamp";
import { firms } from "@/data/firms";
import { officialLists, officialListsCheckedOn, type OfficialList } from "@/data/official-lists";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbs, graph } from "@/lib/structured-data";

const path = "/official-lists";
const title = "Embassy lists of lawyers in Costa Rica";
const trail = [
  { href: "/", label: "Home" },
  { href: path, label: "Embassy lists" },
];

export const metadata = pageMetadata({
  title,
  description:
    "Where the U.S., UK, German, French and Italian embassies publish their lists of lawyers in Costa Rica, what each list contains, and what the embassies say about them.",
  path,
});

const STATUS_LABEL: Record<OfficialList["status"], string> = {
  list: "Published list",
  tool: "Search tool",
  "on-request": "On request",
  none: "No list found",
};

export default function OfficialListsPage() {
  const withList = officialLists.filter((entry) => entry.status === "list" || entry.status === "tool");
  const without = officialLists.filter((entry) => entry.status === "on-request" || entry.status === "none");
  const listedHere = firms.filter((firm) => firm.listedIn && firm.listedIn.length > 0).length;

  const entry = (item: OfficialList) => (
    <li key={item.country} className="border-t border-rule py-7">
      <div className="grid gap-x-10 gap-y-2 lg:grid-cols-[14rem_1fr]">
        <div>
          <h3 className="text-[1.625rem]">{item.country}</h3>
          <p className="label mt-1">{STATUS_LABEL[item.status]}</p>
        </div>
        <div className="max-w-text">
          <p className="label">{item.publisher}</p>
          <p className="mt-1">{item.what}</p>
          {item.caveat ? <p className="mt-3 text-[1.0625rem] leading-[1.55] text-muted">{item.caveat}</p> : null}
          <ul className="mt-3 space-y-1">
            {item.links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener"
                  className="font-display font-bold [font-stretch:90%]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );

  return (
    <>
      <PageHeader
        title={title}
        trail={trail}
        lead="Several embassies publish a list of local lawyers for their citizens. The lists are short, free and official, which makes them a good second source for a name. None of them is a recommendation, and the embassies say so."
      >
        <p className="mt-5">
          <CheckedStamp date={officialListsCheckedOn} />
        </p>
      </PageHeader>

      <Container className="pb-16">
        <div className="prose">
          <p>
            We looked for a list from ten governments whose citizens often live in or visit Costa
            Rica. Five publish one. We link to each list at its source and do not copy names from
            it, because the lists change and the embassy&rsquo;s own page is the current version.
          </p>
          <p>
            A lawyer does not need to be on your embassy&rsquo;s list to act for you, and you do
            not need to be a citizen of a country to read its list. Whoever you find, on a list or
            anywhere else, <Link href="/verify-a-lawyer">check their license yourself</Link>.
          </p>
        </div>

        <section aria-labelledby="published" className="mt-10">
          <h2 id="published">Embassies that publish a list</h2>
          <ul className="mt-4">{withList.map(entry)}</ul>
        </section>

        <section aria-labelledby="unpublished" className="mt-10">
          <h2 id="unpublished">Embassies without a public list</h2>
          <ul className="mt-4">{without.map(entry)}</ul>
        </section>

        <div className="prose mt-10">
          <h2>How to use an embassy list</h2>
          <ul>
            <li>
              <strong>Read the embassy&rsquo;s own note first.</strong> Every list says the
              information comes from the lawyers themselves and that the embassy does not vouch
              for it.
            </li>
            <li>
              <strong>Use it to cross-check.</strong> A firm that appears on an embassy list, has
              a website that states its offices and practice areas, and passes the license check
              has given you three independent things to look at.
            </li>
            <li>
              <strong>Contact more than one.</strong> Ask each for a written fee estimate and for
              the name of the lawyer who would do the work.
            </li>
            <li>
              <strong>If you are arrested or detained,</strong> ask the police to notify your
              embassy. Consular staff can give you their list and explain the process. They do
              not act as your lawyer, and the cost of one is yours.
            </li>
          </ul>
          <h2>Embassy lists and this directory</h2>
          <p>
            In <Link href="/lawyers">the directory</Link>, the line &ldquo;Also listed in&rdquo;
            appears on {listedHere} firms. We add it only when the firm&rsquo;s own web address,
            or an email address at the firm&rsquo;s own domain, appears in one of the five lists
            we compared the directory against: the U.S., U.K., German, French and Italian ones.
            It is a fact about the list, not a rating.
          </p>
          <p>
            The pages above were read on {formatDate(officialListsCheckedOn, "long")}. Embassies
            move and replace these documents often. If a link no longer works,{" "}
            <Link href="/contact">tell us</Link> and search the embassy&rsquo;s site for
            &ldquo;lawyers&rdquo; or &ldquo;legal assistance&rdquo;.
          </p>
          <NotLegalAdvice />
        </div>
      </Container>
      <JsonLd data={graph(breadcrumbs(trail))} />
    </>
  );
}
