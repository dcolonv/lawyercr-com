import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Callout, Container, NotLegalAdvice, PageHeader } from "@/components/Page";
import { CheckedStamp } from "@/components/Stamp";
import { sources } from "@/data/sources";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbs, graph, organizationId } from "@/lib/structured-data";
import { absoluteUrl, siteConfig } from "@/site.config";

const path = "/verify-a-lawyer";
const title = "How to verify a lawyer or notary in Costa Rica";
const description =
  "Check a Costa Rican lawyer’s bar membership and a notary’s registration yourself, free, in two official lookups. What each screen shows and what the words mean.";
const checked = "2026-12-07";
const published = "2026-12-07";
const trail = [
  { href: "/", label: "Home" },
  { href: path, label: "Verify a lawyer" },
];

export const metadata = pageMetadata({
  title,
  description,
  path,
  article: { published, updated: checked },
});

/** A label as it appears on the Spanish screen: read as Spanish, and left alone by page translators. */
function Es({ children }: { children: React.ReactNode }) {
  return (
    <strong lang="es" translate="no">
      {children}
    </strong>
  );
}

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

export default function VerifyPage() {
  return (
    <>
      <PageHeader
        title={title}
        trail={trail}
        lead="Two free public lookups answer the two questions that matter: is this person a member of the bar, and may they act as a notary today? Each takes about a minute. Do both before you sign anything or send money."
      >
        <p className="mt-5">
          <CheckedStamp date={checked} />
        </p>
      </PageHeader>

      <Container className="pb-16">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-[3px] border border-rule bg-sheet p-6">
            <p className="label">Check a lawyer</p>
            <p className="mt-1 font-display text-[1.5rem] font-bold leading-[1.15] [font-stretch:84%]">
              Colegio de Abogados y Abogadas de Costa Rica
            </p>
            <p className="mt-2 text-[1.0625rem] leading-[1.5]">
              The bar association&rsquo;s member lookup. Search by name, bar number or ID number.
            </p>
            <p className="mt-4">
              <a href={sources.barLookup} target="_blank" rel="noopener" className="btn">
                Open the bar&rsquo;s lookup
              </a>
            </p>
          </div>
          <div className="rounded-[3px] border border-rule bg-sheet p-6">
            <p className="label">Check a notary</p>
            <p className="mt-1 font-display text-[1.5rem] font-bold leading-[1.15] [font-stretch:84%]">
              Dirección Nacional de Notariado
            </p>
            <p className="mt-2 text-[1.0625rem] leading-[1.5]">
              The notary regulator&rsquo;s register. Shows whether a notary is authorized today.
            </p>
            <p className="mt-4">
              <a href={sources.dnnLookup} target="_blank" rel="noopener" className="btn">
                Open the notary register
              </a>
            </p>
          </div>
        </div>
        <p className="label mt-3">Both sites are official, in Spanish, and open in a new tab.</p>

        <article className="prose mt-10">
          <h2>Why two checks</h2>
          <p>
            In Costa Rica a person counts as a lawyer before the authorities only if they are
            registered in the Colegio de Abogados y Abogadas (
            <Ext href={sources.barLaw}>Ley Orgánica del Colegio de Abogados</Ext>, article 6), and
            only lawyers may represent parties in court (
            <Ext href={sources.judiciaryLaw}>Ley Orgánica del Poder Judicial</Ext>, article 248).
            A law degree from another country does not count until the degree has been recognized
            in Costa Rica and the person has been admitted to the bar.
          </p>
          <p>
            A notary is something more. Every notary is a lawyer, but a lawyer becomes a notary
            only with a postgraduate degree in notarial law and at least two years of bar
            membership (<Ext href={sources.notarialCode}>Código Notarial</Ext>, article 3), and
            has to stay registered and authorized with the Dirección Nacional de Notariado, known
            as the DNN. Only a notary can sign the deed that transfers a property, creates a
            company or grants a power of attorney. So a person can pass the first check and fail
            the second.
          </p>

          <h2>Check the lawyer with the bar</h2>
          <ol>
            <li>
              Open the bar&rsquo;s page <Ext href={sources.barLookup}>Consulta Agremiados(as)</Ext>.
              &ldquo;Agremiado&rdquo; means member.
            </li>
            <li>
              Pick a tab. <Es>Nombre</Es> searches by name and has three boxes: Nombre
              (given name), Primer Apellido (first surname) and Segundo Apellido (second surname).
              Costa Ricans use two surnames, so ask for both. <Es>Número de Carné</Es>{" "}
              searches by bar membership number, and <Es>Cédula</Es> by national ID
              number. A number is the surest search, because names repeat. Any lawyer can tell you
              their carné number, and it is often printed on their letterhead or stamp.
            </li>
            <li>
              Press <Es>Buscar</Es>. The result shows the date and time of your query and a
              table with the member&rsquo;s name, carné, date of admission, professional status
              (Condición Profesional), type of suspension (Tipo Suspensión) and dues status
              (Colegiatura), among other columns.
            </li>
            <li>
              Read the status columns. When we tested the lookup, a record with no suspension
              showed &ldquo;NO APLICA&rdquo; under Tipo Suspensión, and paid-up dues showed as
              &ldquo;Al día&rdquo; under Colegiatura. We have not seen every value the site can
              display. If a word is unclear, take a screenshot and ask the Colegio what it means
              before you rely on it.
            </li>
            <li>
              Open the fourth tab, <Es>Suspendidos</Es>. It is a table of suspended
              lawyers that you can filter by name or carné. Each row gives the board resolution,
              the length of the suspension and the dates it runs from and to.
            </li>
          </ol>
          <p>
            The bar says in its <Ext href={sources.barFaq}>questions and answers</Ext> that member
            information is public and free to consult on its website. A lawyer who is suspended,
            or who has voluntarily retired from practice, must not practice (
            <Ext href={sources.ethicsCode}>the bar&rsquo;s code of duties</Ext>, article 24).
            Suspensions happen for discipline and also for money: a member six months behind on
            dues is warned, given a month to pay and then suspended until the debt is cleared (Ley
            Orgánica del Colegio de Abogados, article 33).
          </p>

          <h2>Check the notary with the DNN</h2>
          <ol>
            <li>
              Open <Ext href={sources.dnnLookup}>consulta.dnn.go.cr</Ext> and stay on the tab{" "}
              <Es>Búsqueda por Notario</Es>.
            </li>
            <li>
              In the dropdown <Es>Filtros</Es> choose what you will search by: Nombre
              Completo (full name), Identificación (ID number) or Carné Abogado (the bar number).
              Type it in the box and press the magnifier button.
            </li>
            <li>
              Find the column <Es>Estado</Es> in the results. HABILITADO means the notary
              is authorized to act now. INHABILITADO means they are not. The register also uses
              Fallecido (deceased) and Inscrito sin habilitación (registered but not authorized).
            </li>
            <li>
              Click the name to open the profile. The header repeats the status and shows a badge
              for the notary&rsquo;s liability insurance. The tab <Es>Eventos</Es> lists the
              notary&rsquo;s history with dates: appointments and authorizations, and also
              suspensions and periods without authorization.
            </li>
          </ol>
          <p>
            INHABILITADO is not always a mark of misconduct. Under article 13 of the Código
            Notarial a notary is taken off the active list when suspended as a sanction, and also
            when they ask to be, when they are abroad for more than six months, or when the yearly
            insurance policy is unpaid. Many lawyers simply choose not to practice as notaries.
            What it does mean, in every case, is that this person cannot sign your deed today.
          </p>
          <p>
            The DNN explains that the <Ext href={sources.dnnEventsFaq}>Eventos tab</Ext> lets you
            see whether a notary was authorized on a given date, which is useful for checking a
            deed that was already signed. It also says disciplinary records are published for at
            most ten years after they expire, so a clean history on screen is not proof of a clean
            record before that.
          </p>

          <Callout title="The insurance badge matters">
            <p>
              Notaries used to pay into a guarantee fund. Since November 2021 that fund has been
              replaced by compulsory professional liability insurance: every practicing notary
              must hold a policy, and one who falls behind on the premium is taken off the active
              list (Código Notarial, articles 9 and 13). The profile shows the policy&rsquo;s
              status, or &ldquo;No Registra Póliza&rdquo; when there is none on record.
            </p>
          </Callout>

          <h2>Check a notarized document</h2>
          <p>
            Notaries issue documents on numbered security paper, and the DNN lets anyone trace a
            sheet. On the same site choose the tab <Es>Búsqueda por Folio</Es> and type
            the sheet&rsquo;s consecutive number, which the DNN says is{" "}
            <Ext href={sources.dnnFolioFaq}>printed at the bottom right of the paper</Ext>. The
            printed code joins the notary&rsquo;s carné, a hyphen and the consecutive number; only
            the last part goes in the box. The result names the notary the sheet belongs to and
            the date it was collected.
          </p>
          <p>
            If the name does not match the notary who signed, ask why before you rely on the
            document. The lookup also warns when a sheet is from an old issue: paper with a
            consecutive number of 37.455.809 or lower has been{" "}
            <Ext href={sources.dnnObsoletePaperFaq}>declared obsolete by the DNN</Ext>.
          </p>

          <h2>What the lookups do not tell you</h2>
          <ul>
            <li>
              <strong>Whether the lawyer is good at your kind of case.</strong> Costa Rica has no
              official system of legal specialties. A lawyer&rsquo;s field is a matter of their own
              choice and experience, so ask how often they handle matters like yours.
            </li>
            <li>
              <strong>Whether a firm stands behind the person.</strong> Responsibility for the work
              falls on the professional who was hired or who signs, even when they act in a
              firm&rsquo;s name (<Ext href={sources.feeDecreePdf}>fee schedule</Ext>, article 5).
              Verify the individual who will sign your documents, not just the firm on the door.
            </li>
            <li>
              <strong>Whether someone who is not a lawyer is doing the work.</strong> Relocation
              advisers, real estate agents and residency services are not lawyers unless the
              person appears in the bar&rsquo;s lookup. A lawyer may not lend their name or
              signature so that someone without a license practices law (code of duties, article
              18).
            </li>
          </ul>

          <h2>Five warning signs before you pay</h2>
          <p>Each of these breaks a written rule of the profession, so none is a matter of style.</p>
          <ul>
            <li>
              <strong>A promise that you will win or be approved.</strong> A lawyer must never
              guarantee success (code of duties, article 33).
            </li>
            <li>
              <strong>A price well below the legal minimum.</strong> Lawyers may not charge less
              than the fee schedule sets (code of duties, article 68). The{" "}
              <Link href="/notary-fee-calculator">calculator</Link> shows the minimum for a deed.
            </li>
            <li>
              <strong>No receipt.</strong> A lawyer must always give a receipt for money received,
              and must keep client funds separate from their own (articles 47 and 50).
            </li>
            <li>
              <strong>No clear fee before starting.</strong> Fees and expenses, and how they will
              be paid, must be agreed before the lawyer takes the case (article 48). The fee
              schedule calls a written contract the proper way to do it.
            </li>
            <li>
              <strong>A paper asking you to give up the right to complain.</strong> Any such
              agreement is void (article 10).
            </li>
          </ul>

          <h2>If the check turns up a problem</h2>
          <p>
            If a person holding themselves out as a lawyer does not appear in the bar&rsquo;s
            lookup, or appears as suspended, do not hire them, and consider telling the Colegio.
            If you have already paid a lawyer or notary and something has gone wrong, read{" "}
            <Link href="/guides/complaint-against-lawyer-costa-rica">
              how to complain about a lawyer or notary in Costa Rica
            </Link>
            . Complaints about lawyers have a two-year time limit, so do not wait.
          </p>
          <p>
            Embassies publish lists of local lawyers, which are a useful second source for a name.{" "}
            <Link href="/official-lists">See the embassy lists</Link>. Ready to look for a firm?{" "}
            <Link href="/lawyers">Search the directory</Link>.
          </p>

          <h2>Sources</h2>
          <ul>
            <li>
              Colegio de Abogados y Abogadas de Costa Rica:{" "}
              <Ext href={sources.barLookup}>member lookup</Ext>,{" "}
              <Ext href={sources.barFaq}>questions and answers</Ext>, and the{" "}
              <Ext href={sources.ethicsCode}>
                Código de Deberes Jurídicos, Morales y Éticos del Profesional en Derecho
              </Ext>{" "}
              (PDF), articles 10, 18, 24, 33, 47, 48, 50 and 68.
            </li>
            <li>
              Dirección Nacional de Notariado: <Ext href={sources.dnnLookup}>public register</Ext>{" "}
              and its answers on <Ext href={sources.dnnEventsFaq}>a notary&rsquo;s history</Ext>,{" "}
              <Ext href={sources.dnnFolioFaq}>security paper</Ext> and{" "}
              <Ext href={sources.dnnObsoletePaperFaq}>obsolete paper</Ext>.
            </li>
            <li>
              <Ext href={sources.barLaw}>Ley Orgánica del Colegio de Abogados (Ley 13)</Ext>,
              articles 6 and 33; <Ext href={sources.judiciaryLaw}>Ley Orgánica del Poder Judicial</Ext>,
              article 248; <Ext href={sources.notarialCode}>Código Notarial (Ley 7764)</Ext>,
              articles 3, 9, 13 and 23.
            </li>
          </ul>
          <p>
            All sources are in Spanish and were read on {formatDate(checked, "long")}. Screen
            labels are quoted as the sites showed them that day; our English explanations of them
            are our own.
          </p>
          <NotLegalAdvice />
        </article>
      </Container>

      <JsonLd
        data={graph(breadcrumbs(trail), {
          "@type": "Article",
          headline: title,
          description,
          url: absoluteUrl(path),
          mainEntityOfPage: absoluteUrl(path),
          datePublished: published,
          dateModified: checked,
          inLanguage: siteConfig.language,
          image: absoluteUrl("/opengraph-image"),
          author: { "@id": organizationId },
          publisher: { "@id": organizationId },
        })}
      />
    </>
  );
}
