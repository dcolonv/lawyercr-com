import { Suspense } from "react";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { CalculatorView } from "@/components/calculator/CalculatorView";
import { NotaryFeeCalculator } from "@/components/calculator/NotaryFeeCalculator";
import { JsonLd } from "@/components/JsonLd";
import { Container, NotLegalAdvice, PageHeader } from "@/components/Page";
import { CheckedStamp } from "@/components/Stamp";
import { formatColones, formatDate, formatRate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { calculate, DEFAULT_INPUT, NOTARY_TARIFF, notaryFee } from "@/lib/notary-fee";
import { breadcrumbs, graph, organizationId } from "@/lib/structured-data";
import { TRANSFER_CHARGES, transferCharges } from "@/lib/transfer-costs";
import { absoluteUrl, siteConfig } from "@/site.config";

const path = "/notary-fee-calculator";
const title = "Costa Rica notary fee and closing cost calculator";
const description =
  "Work out the minimum notary fee on a sale, mortgage or other deed in Costa Rica, plus transfer tax, registry fee and stamps on a property purchase. Sources linked.";
const trail = [
  { href: "/", label: "Home" },
  { href: path, label: "Fee calculator" },
];

export const metadata = pageMetadata({ title, description, path });

const EXAMPLES = [2_000_000, 11_000_000, 16_500_000, 33_000_000, 100_000_000, 250_000_000];
const BRACKET_LABELS = [
  "Up to ₡11,000,000",
  "From ₡11,000,000 to ₡16,500,000",
  "From ₡16,500,000 to ₡33,000,000",
  "Above ₡33,000,000",
];

const sinalevi = {
  decree: NOTARY_TARIFF.consolidatedUrl,
  notarialCode: "https://sinalevi.go.cr/ResultadosNormativa/Informacion?param1=42683&param2=148303&param3=1",
  vat: "https://sinalevi.go.cr/ResultadosNormativa/Informacion?param1=32526&param2=150649&param3=1",
  annulment: "https://nexuspj.poder-judicial.go.cr/document/sen-1-0034-1214687",
  cassation: "https://nexuspj.poder-judicial.go.cr/document/sen-1-0004-1281839",
};

/** Shown on the page and repeated, word for word, in the FAQPage structured data. */
const QUESTIONS: { q: string; a: string }[] = [
  {
    q: "Can a notary in Costa Rica charge less than this?",
    a: "No. The fee schedule says notary fees may not be lower than its percentages and minimum amounts (article 62), and the Código Notarial lets a notary be suspended for up to a month for charging less than the tariff (article 143). A quote below the figure this calculator gives is a reason to ask questions.",
  },
  {
    q: "Can a notary charge more?",
    a: "Yes, within limits. The Código Notarial allows a higher fee only when it was agreed with the client in writing and is no more than 50% above the tariff (article 143). The fee schedule also allows a 50% surcharge for a complex deed, again only with a written agreement (article 71).",
  },
  {
    q: "Who pays the notary fee and the taxes, the buyer or the seller?",
    a: "Unless the parties agree otherwise, the fee schedule splits notary fees, duties, stamps and taxes equally between them, and puts the costs of creating or cancelling a mortgage on the debtor (article 68). The transfer tax law also makes buyer and seller each liable for half of the tax. A sale contract can move all of it to one side, so read that clause before you sign.",
  },
  {
    q: "Is VAT charged on the price of the property?",
    a: "No. A transfer of real estate that pays the transfer tax is outside value added tax (Ley 6826, article 9). The 13% VAT applies to the notary’s fee, as it does to professional services in general. The law lists no exemption or reduced rate for legal or notarial fees.",
  },
  {
    q: "Does the notary fee cover the title check and other legal work?",
    a: "Not necessarily. The fee in the schedule is for the deed. Work that follows from it is paid separately (article 73), and so is advice from a lawyer acting for you alone. The schedule’s minimum for a registry study is ₡18,150 per study (article 93), and time billed by the hour may not be charged below ₡90,750 an hour (article 63).",
  },
  {
    q: "What if the deal falls through after the deed is drafted?",
    a: "If the parties withdraw once the document has been prepared, the notary is entitled to half of the total fee from whoever ordered the work (article 72).",
  },
  {
    q: "The price is in US dollars. How is the fee worked out?",
    a: "The scale is written in colones, so a dollar price is converted first. Choose US dollars in the calculator and enter the exchange rate you want to use; the Central Bank of Costa Rica publishes a reference rate every day. The result is shown in both currencies.",
  },
];

export default function CalculatorPage() {
  const fallback = calculate(DEFAULT_INPUT);
  const example = notaryFee(100_000_000);
  const exampleCharges = transferCharges(100_000_000);

  return (
    <>
      <PageHeader
        title={title}
        trail={trail}
        lead="Enter the value of a sale, a mortgage or any other deed. You get the minimum fee a Costa Rican notary must charge under the national fee schedule and, for a property transfer, the taxes, registry fee and stamps that come with it."
      >
        <p className="mt-5">
          <CheckedStamp date={NOTARY_TARIFF.checkedOn} />
        </p>
      </PageHeader>

      <Container>
        <div className="rounded-[3px] border border-rule bg-sheet p-5 sm:p-8 [--stamp-gap:var(--color-sheet)]">
          {/* Until the script loads, the default example is shown, worked out by the same function. */}
          <Suspense fallback={<CalculatorView input={DEFAULT_INPUT} outcome={fallback} />}>
            <NotaryFeeCalculator />
          </Suspense>
        </div>
      </Container>

      <Container className="py-12">
        <div className="prose">
          <h2>How the notary fee is worked out</h2>
          <p>
            Notaries in Costa Rica do not set their own prices for deeds. The fee schedule for
            lawyers and notaries, {NOTARY_TARIFF.decree}, fixes a minimum that depends on the value
            of the act. The scale is marginal, like income tax bands: each rate applies only to the
            slice of the value that falls inside its band, and the slices are added up.
          </p>
        </div>
        <div className="table-wrap mt-5 max-w-text">
          <table>
            <caption className="sr-only">General notary tariff, article 74</caption>
            <thead>
              <tr>
                <th scope="col">Slice of the value</th>
                <th scope="col" className="text-right">
                  Rate
                </th>
              </tr>
            </thead>
            <tbody>
              {NOTARY_TARIFF.brackets.map((bracket, index) => (
                <tr key={bracket.rate}>
                  <td>{BRACKET_LABELS[index]}</td>
                  <td className="num text-right">{formatRate(bracket.rate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="prose mt-5">
          <p>
            No act with a value pays less than {formatColones(NOTARY_TARIFF.minimumFee)}. On a
            ₡100,000,000 sale the slices give ₡220,000, ₡82,500, ₡206,250 and ₡670,000, which add
            up to {formatColones(example.fee)}, or {formatRate(Number(example.shareOfValue.toFixed(5)))}{" "}
            of the price. With 13% VAT the notary&rsquo;s bill is at least{" "}
            {formatColones(example.total)}.
          </p>

          <h2>Worked examples</h2>
          <p>
            Each row is the general tariff for a deed of that value, such as a sale or a mortgage,
            before and after VAT.
          </p>
        </div>
        <div className="table-wrap mt-5 max-w-text">
          <table>
            <caption className="sr-only">Minimum notary fee for six values</caption>
            <thead>
              <tr>
                <th scope="col">Value of the deed</th>
                <th scope="col" className="text-right">
                  Minimum fee
                </th>
                <th scope="col" className="text-right">
                  With 13% VAT
                </th>
              </tr>
            </thead>
            <tbody>
              {EXAMPLES.map((value) => {
                const result = notaryFee(value);
                return (
                  <tr key={value}>
                    <td className="num">{formatColones(value)}</td>
                    <td className="num text-right">{formatColones(result.fee)}</td>
                    <td className="num text-right">{formatColones(result.total)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="prose mt-5">
          <h2>Acts that pay half or a quarter</h2>
          <p>
            Some acts pay a fraction of the general tariff, always with the same{" "}
            {formatColones(NOTARY_TARIFF.minimumFee)} floor.
          </p>
          <ul>
            <li>
              <strong>Half the tariff (article 75):</strong> cancelling a mortgage or pledge in
              whole or in part, a mortgage given to the seller for all or part of the price, a
              purchase option, replacing the debtor, substituting or extending a guarantee without
              raising the capital, changing the terms of a mortgage loan other than extending its
              term, cancelling a lease, extending a deadline to exercise rights, and the other acts
              the article lists.
            </li>
            <li>
              <strong>A quarter of the tariff (article 76):</strong> correcting the registered
              characteristics of a property, and segregating lots in the owner&rsquo;s own name. Here
              the floor applies to each property.
            </li>
          </ul>
          <p>
            Other notarial acts have fixed minimums instead of a percentage: a power of attorney
            costs at least ₡90,750 (article 96), a will ₡121,000 (article 97), and forming a company
            ₡181,500 (article 95).{" "}
            <Link href="/guides/lawyer-fees-costa-rica">How lawyer fees work in Costa Rica</Link>{" "}
            lists more of them.
          </p>

          <h2>What a property purchase costs on top</h2>
          <p>
            When the deed transfers real estate, the calculator adds the charges the State and the
            professional bodies collect. On a ₡100,000,000 purchase they come to{" "}
            {formatColones(exampleCharges.total)}:
          </p>
          <ul>
            <li>
              <strong>Transfer tax, 1.5%.</strong> It is charged on the real value of the deal,
              which may not be lower than the highest value on record for the property, and it is
              due within 15 working days of signing. Buyer and seller each owe half and are jointly
              liable for all of it. The National Registry will not register the deed without proof
              of payment.
            </li>
            <li>
              <strong>National Registry fee, ₡5 per ₡1,000 (0.5%).</strong> Worked out on the
              higher of the value the parties state and the value in the Registry&rsquo;s own
              records.
            </li>
            <li>
              <strong>Municipal stamp, ₡2 per ₡1,000 (0.2%),</strong> and{" "}
              <strong>agrarian stamp, ₡1.50 per ₡1,000 (0.15%).</strong>
            </li>
            <li>
              <strong>Bar association stamp,</strong> a fixed amount from ₡1,100 to ₡55,000
              depending on the value, and a <strong>National Archive stamp</strong> of ₡20.
            </li>
          </ul>
          <p>
            The four percentage charges add up to 2.35% of the value. With the notary&rsquo;s
            minimum fee and its VAT, a ₡100,000,000 purchase carries about{" "}
            {formatColones(exampleCharges.total + example.total)} in statutory closing costs, or{" "}
            {formatRate(Number(((exampleCharges.total + example.total) / 100_000_000).toFixed(4)))}.
            Each statute is linked in the result table above.
          </p>
          <p>
            Two things we could not confirm at an official source are left out. The Registry&rsquo;s
            fee law allows a 6% discount on taxes and stamps paid when the deed is presented, and
            we did not verify how it is applied today. And the articles of the Código Fiscal that
            created the general fiscal stamp were repealed in December 2024, so we show no fiscal
            stamp. Ask your notary for an itemized quote and compare it line by line.
          </p>

          <h2>Is this scale still in force?</h2>
          <p>
            Yes. {NOTARY_TARIFF.decree} took effect on 1 February 2019 and the State&rsquo;s legal
            database lists it as in force. In October 2022 a new decree turned the minimum fees
            into optional reference amounts. A court suspended it within days, the Tribunal
            Contencioso Administrativo annulled it in full on 16 February 2024, and on 27 February
            2025 the Sala Primera of the Supreme Court rejected the State&rsquo;s appeal, which made
            the annulment final. The minimums are binding again, as they were before.
          </p>
          <p>
            The decree says its fixed amounts should rise every two years with inflation, by no
            more than 10%. We found no such increase published since 2019, and the consolidated
            text still shows the 2019 amounts. If one is published, the thresholds and the floor
            on this page will change, and the date in the stamp at the top tells you when we last
            looked.
          </p>

          <h2>Questions people ask</h2>
          {QUESTIONS.map((item) => (
            <div key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}

          <h2>Sources</h2>
          <ul>
            <li>
              <a href={NOTARY_TARIFF.sourceUrl} target="_blank" rel="noopener">
                {NOTARY_TARIFF.decree}, {NOTARY_TARIFF.decreeTitle}
              </a>{" "}
              (PDF from the Colegio de Abogados y Abogadas de Costa Rica, as first published), and
              its{" "}
              <a href={sinalevi.decree} target="_blank" rel="noopener">
                consolidated text on SINALEVI
              </a>
              , the State&rsquo;s legal database. Articles 62 to 76 and 93 to 97.
            </li>
            <li>
              <a href={sinalevi.notarialCode} target="_blank" rel="noopener">
                Código Notarial (Ley 7764)
              </a>
              , article 143, on charging below or above the tariff.
            </li>
            <li>
              <a href={sinalevi.vat} target="_blank" rel="noopener">
                Ley de Impuesto al Valor Agregado (Ley 6826)
              </a>
              , articles 1, 9 and 10.
            </li>
            <li>
              <a href={TRANSFER_CHARGES.transferTax.url} target="_blank" rel="noopener">
                Ley del Impuesto sobre Traspasos de Bienes Inmuebles
              </a>
              , articles 6, 7, 8 and 15;{" "}
              <a href={TRANSFER_CHARGES.registry.url} target="_blank" rel="noopener">
                Ley de Aranceles del Registro Público (Ley 4564)
              </a>
              , articles 2 and 3;{" "}
              <a href={TRANSFER_CHARGES.municipalStamp.url} target="_blank" rel="noopener">
                Código Municipal
              </a>
              , article 93;{" "}
              <a href={TRANSFER_CHARGES.agrarianStamp.url} target="_blank" rel="noopener">
                Ley 5792
              </a>
              , article 14;{" "}
              <a href={TRANSFER_CHARGES.archiveStamp.url} target="_blank" rel="noopener">
                Ley 43 of 1934
              </a>
              , article 6.
            </li>
            <li>
              Tribunal Contencioso Administrativo,{" "}
              <a href={sinalevi.annulment} target="_blank" rel="noopener">
                judgment 2024000958 of 16 February 2024
              </a>
              , and Sala Primera,{" "}
              <a href={sinalevi.cassation} target="_blank" rel="noopener">
                resolution 000286-F-S1-2025 of 27 February 2025
              </a>
              , on the 2022 decree.
            </li>
          </ul>
          <p>All sources are in Spanish and were read on {formatDate(NOTARY_TARIFF.checkedOn, "long")}.</p>
          <NotLegalAdvice />
          <p>
            Need someone to do the work? See{" "}
            <Link href="/lawyers/real-estate">real estate lawyers</Link> and{" "}
            <Link href="/lawyers/notary">firms with notary services</Link>, and{" "}
            <Link href="/verify-a-lawyer">check the notary&rsquo;s registration</Link> before you sign.
          </p>
        </div>
        <AdSlot name="calculator-end" />
      </Container>

      <JsonLd
        data={graph(
          breadcrumbs(trail),
          {
            "@type": "WebApplication",
            name: title,
            url: absoluteUrl(path),
            description,
            applicationCategory: "FinanceApplication",
            operatingSystem: "Any",
            inLanguage: siteConfig.language,
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            publisher: { "@id": organizationId },
          },
          {
            "@type": "FAQPage",
            mainEntity: QUESTIONS.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          },
        )}
      />
    </>
  );
}
