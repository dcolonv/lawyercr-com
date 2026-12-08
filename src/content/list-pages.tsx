import type { ReactNode } from "react";
import Link from "next/link";

/**
 * The text of each practice-area and region page under /lawyers/. Every page
 * that listPages() produces needs an entry here (the page throws at build
 * time if one is missing), and each entry is written for that page alone.
 *
 * Amounts come from the fee schedule, Decreto Ejecutivo N.º 41457-JP. Only
 * articles 1 to 100 are cited by number, because a 2019 amendment renumbered
 * the ones after 100. Other statutes are named where they are used.
 */
export type ListPageContent = {
  /** 50 to 160 characters, unique. */
  description: string;
  /** The answer under the h1. */
  lead: string;
  /** Shown after the list of firms, so it must not say where on the page the firms are. */
  body: ReactNode;
  /** Shown under the list. */
  related: { href: string; label: string }[];
};

/** The decree the amounts come from, linked once per page. */
export const feeScheduleSource = {
  label: "Decreto Ejecutivo N.º 41457-JP, the fee schedule for lawyers and notaries (PDF, in Spanish)",
  url: "https://www.abogados.or.cr/normativaCAB/arancel2019.pdf",
};

export const listPageContent: Record<string, ListPageContent> = {
  "real-estate": {
    description:
      "Law firms in Costa Rica that list real estate work, with offices, languages and the date each listing was checked. Plus what the law sets for closing fees.",
    lead: "A property sale in Costa Rica is signed before a notary and counts against third parties once it is registered. The notary has to be impartial, so the title check is the job to give a lawyer of your own.",
    body: (
      <>
        <p>
          Every transfer of land goes through a deed signed before a notary public, who in Costa
          Rica is always a lawyer. The notary also carries out the registry searches and files the
          deed at the National Registry (Código Notarial, article 34). The same code obliges the
          notary to act impartially toward everyone who signs (article 35). A buyer who wants
          someone on their side alone hires a lawyer for the checks that come before the deed: who
          owns the property, what liens and annotations sit on it, whether the survey plan matches,
          and, near the coast, whether the land is titled or a concession in the maritime zone.
        </p>
        <p>
          The notary&rsquo;s fee is not open to bargaining downward. The fee schedule sets a minimum
          that starts at 2% of the value and falls to 1% above ₡33 million, with a floor of
          ₡60,500 (article 74). A purchase option pays half that scale (article 75). On top come a
          1.5% transfer tax, a 0.5% registry fee and smaller stamps. The{" "}
          <Link href="/notary-fee-calculator">notary fee calculator</Link> works all of it out for
          a given price.
        </p>
        <p>
          The firms on this page name real estate among their practice areas on their own websites. Before
          you sign anything, <Link href="/verify-a-lawyer">check the lawyer&rsquo;s license</Link>{" "}
          and, if they will also act as notary, their notary registration.
        </p>
      </>
    ),
    related: [
      { href: "/guides/lawyer-to-buy-property-costa-rica", label: "Do you need a lawyer to buy property in Costa Rica?" },
      { href: "/guides/lawyer-vs-notary-costa-rica", label: "Lawyer or notary: who does what" },
      { href: "/notary-fee-calculator", label: "Notary fee and closing cost calculator" },
    ],
  },
  immigration: {
    description:
      "Law firms in Costa Rica that list immigration and residency work, with offices and languages, and the minimum fees the law sets for residency filings.",
    lead: "You can file a residency application yourself, and many people do. A lawyer is worth paying when your documents come from several countries, when an application was refused, or when you cannot be in the country to follow it.",
    body: (
      <>
        <p>
          Immigration work for foreigners is mostly paperwork done in the right order: documents
          from your home country, each with an apostille and an official translation into Spanish,
          then the application itself and the follow-up until a decision arrives. A lawyer adds no
          legal power to the application. What you are buying is someone who knows what the
          immigration office will ask for and who can act for you under a power of attorney while
          you are abroad.
        </p>
        <p>
          The fee schedule sets minimum fees for this work unless you and the lawyer agree an
          hourly rate (article 12): ₡121,000 for a renewal, an extension, a change of status or a
          temporary work permit; ₡302,500 for a residence card; ₡363,000 for naturalization; and
          ₡605,000 for pensionado or rentista status. If an application is refused and the lawyer
          files an appeal, the schedule allows 50% more. Government fees, translations and
          apostilles are extra.
        </p>
        <p>
          The firms on this page list immigration or residency among their services on their own
          websites. Ask for the fee in writing, ask what it leaves out, and{" "}
          <Link href="/verify-a-lawyer">check the license</Link> of the lawyer who will sign your
          filing.
        </p>
      </>
    ),
    related: [
      { href: "/guides/lawyer-for-costa-rica-residency", label: "Do you need a lawyer for Costa Rica residency?" },
      { href: "/guides/apostille-costa-rica", label: "Apostilles and official translations" },
      { href: "/guides/power-of-attorney-costa-rica", label: "Power of attorney in Costa Rica" },
    ],
  },
  corporate: {
    description:
      "Law firms in Costa Rica that list company and business work: incorporation, contracts and corporate upkeep. Offices, languages and legal minimum fees.",
    lead: "A Costa Rican company is created by a deed signed before a notary and then registered, so setting one up always involves a lawyer. The yearly upkeep is where costs and missed deadlines tend to hide.",
    body: (
      <>
        <p>
          Company work covers three stages. First comes incorporation: choosing the type of
          company, drafting its articles and signing the deed. Then comes the life of the company:
          appointing and changing directors, increasing capital, keeping its legal books and
          filings in order. Last comes the exit: selling the shares, or dissolving the company.
        </p>
        <p>
          The fee schedule gives minimums for each. Incorporating a company by public deed costs at
          least ₡181,500 in notary fees (article 95). A capital increase, a dissolution, or a
          change of by-laws or officers costs at least ₡90,750 each. Reviewing a share transfer
          as a study that supports a deed starts at ₡242,000 (article 79), and drafting a private
          contract is charged at half the general lawyers&rsquo; scale, with a floor of ₡60,500
          (article 57). Registry fees and the yearly tax on companies are separate.
        </p>
        <p>
          The firms on this page list corporate, commercial or company work on their own websites. Some
          advise multinationals and some set up a single company for a house purchase, so read
          each firm&rsquo;s own description before you write to it.
        </p>
      </>
    ),
    related: [
      { href: "/guides/company-formation-costa-rica-lawyer", label: "Setting up a company in Costa Rica: where a lawyer comes in" },
      { href: "/guides/lawyer-fees-costa-rica", label: "How lawyer fees work in Costa Rica" },
    ],
  },
  tax: {
    description:
      "Law firms in Costa Rica that list tax work, with offices, languages and the date each listing was checked, and how tax matters are billed under the fee schedule.",
    lead: "Tax advice in Costa Rica comes from lawyers and from accountants. A tax lawyer is the one to ask about the structure of a purchase or a company, and the one who can represent you in a dispute with the tax authority.",
    body: (
      <>
        <p>
          For a foreigner the tax questions that most often need a lawyer are tied to assets: how
          to hold a property, what a sale will cost, and what a company owes each year whether or
          not it trades. Two rules from the property side show why structure matters. The transfer
          tax is 1.5% of the value, and it also applies to an indirect transfer, meaning a deal
          that hands over control of the company that owns the property (Ley del Impuesto sobre
          Traspasos de Bienes Inmuebles, articles 2 and 8). And professional fees, including the
          lawyer&rsquo;s own, carry 13% value added tax (Ley 6826, article 10).
        </p>
        <p>
          The fee schedule has no flat price for tax advice, so it is billed by the hour, with a
          legal minimum of ₡90,750 an hour (article 7), or by written agreement. A dispute is
          different. A tax case in court with an amount at stake falls under the general
          litigation scale of 20%, 15% and 10% by bands (article 16), and a proceeding before an
          administrative office is charged at half that scale, or at least ₡242,000 when no amount
          can be put on it (article 11).
        </p>
        <p>The firms on this page list tax among their practice areas on their own websites.</p>
      </>
    ),
    related: [
      { href: "/guides/lawyer-fees-costa-rica", label: "How lawyer fees work in Costa Rica" },
      { href: "/notary-fee-calculator", label: "Notary fee and closing cost calculator" },
    ],
  },
  family: {
    description:
      "Law firms in Costa Rica that list family law: divorce, custody, child support and recognition of foreign judgments. Offices, languages and legal minimum fees.",
    lead: "Family cases in Costa Rica run in Spanish before the family courts, and a judgment from another country has to be recognized here before it has effect. Both are reasons to choose a lawyer who does this work regularly.",
    body: (
      <>
        <p>
          Family law covers divorce and separation, the division of marital property, custody and
          visiting arrangements, child and spousal support, paternity, adoption, and agreements
          signed before or during a marriage. A couple who agree on everything can sign their
          divorce agreement before a notary and have a court approve it. When they do not agree,
          the case is argued in court.
        </p>
        <p>
          The fee schedule sets these minimums. A divorce or separation by mutual consent costs at
          least ₡181,500 for the court process (article 48), plus the notary&rsquo;s fee for the
          agreement itself, which starts at ₡121,000 when there is no marital property to divide
          (article 94). A contested divorce, a paternity case or an adoption starts at ₡181,500,
          and at ₡242,000 when marital property is in dispute (article 49). Child support
          proceedings start at ₡181,500 (article 50). Having a foreign judgment recognized, a
          procedure called exequátur, starts at ₡302,500 (article 52).
        </p>
        <p>
          The firms on this page list family law on their own websites. A few work only in this field;
          most offer it alongside other work. No firm we checked advertises international child
          abduction cases as a practice of its own, so ask about that experience directly if you
          need it.
        </p>
      </>
    ),
    related: [
      { href: "/guides/how-to-choose-a-lawyer-costa-rica", label: "How to choose a lawyer in Costa Rica" },
      { href: "/guides/lawyer-fees-costa-rica", label: "How lawyer fees work in Costa Rica" },
    ],
  },
  estate: {
    description:
      "Law firms in Costa Rica that list wills, estates and probate, with offices and languages, and the minimum fees the law sets for a will and for probate.",
    lead: "If you own property or a company in Costa Rica, what happens to it when you die is decided here. A will signed before a Costa Rican notary is the plain way to say who inherits.",
    body: (
      <>
        <p>
          Estate work has two halves. Planning is done while you are alive: a will, and sometimes a
          company or trust that holds the assets. Probate comes after a death: a proceeding, in
          court or before a notary, that identifies the heirs, settles debts and ends with the
          assets being registered in the heirs&rsquo; names.
        </p>
        <p>
          One point catches families out. A power of attorney is not a substitute for a will,
          because a mandate ends when the person who gave it dies (Código Civil, article 1278). A
          relative holding your power of attorney cannot sell or transfer anything after your
          death.
        </p>
        <p>
          The fee schedule sets a minimum of ₡121,000 for drawing up a will (article 97). For
          probate the lawyer&rsquo;s minimum is half the general litigation scale, worked out on
          the value of all the assets, and never less than ₡242,000 (article 28). The deed that
          finally transfers each asset to an heir is charged separately.
        </p>
        <p>
          The firms on this page list wills, estates, succession or probate on their own websites. Bring
          a list of what you own in Costa Rica and how each asset is held, in your name or in a
          company&rsquo;s, to the first meeting.
        </p>
      </>
    ),
    related: [
      { href: "/guides/power-of-attorney-costa-rica", label: "Power of attorney in Costa Rica" },
      { href: "/guides/lawyer-vs-notary-costa-rica", label: "Lawyer or notary: who does what" },
    ],
  },
  litigation: {
    description:
      "Law firms in Costa Rica that list disputes, litigation and arbitration, with offices and languages, and how the law sets the minimum fee for a court case.",
    lead: "Court cases in Costa Rica are run in Spanish and take time. Before you sue, know what the law lets a lawyer charge: the minimum is a percentage of the amount in dispute.",
    body: (
      <>
        <p>
          Litigation here means civil and commercial lawsuits, claims against the State, debt
          collection, landlord and tenant cases, and arbitration. Costa Rican firms also offer
          conciliation and mediation, which end a dispute by agreement.
        </p>
        <p>
          For a case with an amount at stake the fee schedule sets a minimum by bands: 20% of the
          first ₡16.5 million, 15% from there to ₡82.5 million, and 10% above that (article 16).
          Unless you agree otherwise in writing, it is paid in thirds: on filing or answering the
          claim, at the end of the evidence stage, and on judgment (article 18). If the case ends
          early by settlement, conciliation or mediation, the fee is half the scale (article 17).
          A case with no amount that can be estimated costs at least ₡242,000 (article 19).
        </p>
        <p>
          The schedule also recognizes the cuota litis agreement, in which the lawyer takes the
          case for a share of what is won (article 6). Whatever you agree, article 5 says a
          written contract is the proper way to fix the scope of the work and the fee. Ask for
          one.
        </p>
        <p>The firms on this page list litigation, dispute resolution or arbitration on their own websites.</p>
      </>
    ),
    related: [
      { href: "/guides/lawyer-fees-costa-rica", label: "How lawyer fees work in Costa Rica" },
      { href: "/guides/complaint-against-lawyer-costa-rica", label: "How to complain about a lawyer or notary" },
    ],
  },
  criminal: {
    description:
      "Law firms in Costa Rica that list criminal defense, with offices, languages and the date each listing was checked, and the minimum defense fees set by law.",
    lead: "If you or someone close to you is arrested or under investigation in Costa Rica, the first calls are to a criminal defense lawyer and to your embassy, which can explain what it can and cannot do for you.",
    body: (
      <>
        <p>
          Criminal defense covers the investigation stage, the preliminary hearing and the trial,
          and also representing a victim who joins the case as a private accuser. Some of the
          firms on this page defend individuals. Others focus on business and financial offenses, so
          read each firm&rsquo;s own description.
        </p>
        <p>
          The fee schedule sets a minimum for the whole defense that depends on the court: ₡484,000
          when the case belongs to a single-judge court (article 38) and ₡726,000 when it goes
          before a panel of judges (article 39). Unless you agree otherwise in writing, it is paid
          in thirds: for the investigation, for the preliminary hearing and for the trial. When a
          case ends through the abbreviated procedure or an alternative measure, the fee is 75% of
          the total. Extradition proceedings start at ₡605,000 (article 41). A lawyer may charge
          more than these minimums under a written agreement, and a serious case will usually cost
          more.
        </p>
        <p>
          Embassies keep lists of local lawyers for exactly this situation. See{" "}
          <Link href="/official-lists">the embassy lists we link to</Link>, and{" "}
          <Link href="/verify-a-lawyer">check the license</Link> of any lawyer before you pay a
          retainer.
        </p>
      </>
    ),
    related: [
      { href: "/official-lists", label: "Embassy lists of lawyers in Costa Rica" },
      { href: "/guides/how-to-choose-a-lawyer-costa-rica", label: "How to choose a lawyer in Costa Rica" },
    ],
  },
  labor: {
    description:
      "Law firms in Costa Rica that list employment and labor law, for employers and employees, with offices, languages and how labor cases are billed by law.",
    lead: "Employment law in Costa Rica applies to anyone who hires here, including a household that employs a gardener or a housekeeper. A lawyer is most useful before a hire or a dismissal, not after.",
    body: (
      <>
        <p>
          Employment work falls into advice and disputes. Advice means contracts, internal work
          rules, pay and benefits, and how to end an employment relationship correctly. Disputes
          are claims brought in the labor courts by an employee or defended by an employer, and
          claims after an accident at work.
        </p>
        <p>
          Most firms listed here advise employers. If you are an employee with a claim, say so in
          your first message, because some firms act for one side only.
        </p>
        <p>
          For court cases the fee schedule works on results. In an ordinary labor case the lawyer
          is due between 25% and 30% of the amount awarded, or of the amount successfully defended
          against, and never less than ₡121,000 (article 32). Work-accident claims are set at 20%
          to 25% of the compensation, with the same ₡121,000 floor. Advice outside court is billed
          by the hour, at no less than ₡90,750 an hour (article 7), or under a written agreement.
        </p>
        <p>The firms on this page list labor or employment law on their own websites.</p>
      </>
    ),
    related: [
      { href: "/guides/lawyer-fees-costa-rica", label: "How lawyer fees work in Costa Rica" },
      { href: "/guides/how-to-choose-a-lawyer-costa-rica", label: "How to choose a lawyer in Costa Rica" },
    ],
  },
  ip: {
    description:
      "Law firms in Costa Rica that list intellectual property: trademarks, patents and copyright. Offices, languages and the minimum registration fees set by law.",
    lead: "A trademark registered in another country is not protected in Costa Rica until it is registered here. Registration is a filing a lawyer handles from start to finish, and the law sets a minimum fee for each kind.",
    body: (
      <>
        <p>
          Intellectual property work is mostly registration: trademarks and trade names for a
          business, patents and designs for an invention or a product, and copyright. It also
          covers licenses and assignments, and opposing someone else&rsquo;s application or
          defending your own.
        </p>
        <p>
          The fee schedule lists a minimum lawyer&rsquo;s fee for each filing (article 13).
          Registering or renewing a trademark, a trade name or an advertising slogan costs at least
          ₡181,500. A patent is at least ₡484,000. A design or utility model is at least ₡242,000.
          An assignment, a change of owner name, a license or a cancellation costs at least
          ₡181,500, and so does a copyright registration. Oppositions and appeals are charged under
          the rule for administrative proceedings (article 11). The registry&rsquo;s own filing
          fees come on top.
        </p>
        <p>
          The firms on this page list intellectual property on their own websites. If all you need is one
          trademark, ask for a fixed price that names the official fees separately and says what
          happens if the application is opposed.
        </p>
      </>
    ),
    related: [
      { href: "/guides/company-formation-costa-rica-lawyer", label: "Setting up a company in Costa Rica: where a lawyer comes in" },
      { href: "/guides/lawyer-fees-costa-rica", label: "How lawyer fees work in Costa Rica" },
    ],
  },
  banking: {
    description:
      "Law firms in Costa Rica that list banking and finance work: loans, mortgages and guarantees. Offices, languages and what the law sets for mortgage deeds.",
    lead: "Banking and finance lawyers in Costa Rica mostly act for lenders, developers and companies raising money. An individual meets this field when a purchase is financed with a mortgage.",
    body: (
      <>
        <p>
          The work covers loan agreements, mortgages and other guarantees, project finance, and
          the regulation of banks and other financial companies. Most of the firms on this page are
          business law firms whose clients are companies.
        </p>
        <p>
          If you are borrowing against a property, a few rules decide what the paperwork costs. A
          mortgage is created by a deed before a notary and pays the general notary scale on the
          amount secured (fee schedule, article 74). The cost of creating or cancelling a mortgage
          falls on the debtor unless the parties agree otherwise (article 68). Cancelling a
          mortgage pays half the scale, and so does a mortgage given to the seller for all or part
          of the price (article 75). The National Registry charges ₡1 per ₡1,000 to register a
          mortgage, a fifth of what it charges for a transfer (Ley de Aranceles del Registro
          Público, article 2).
        </p>
        <p>
          The <Link href="/notary-fee-calculator">calculator</Link> gives the notary&rsquo;s minimum
          for a mortgage or its cancellation. The firms on this page list banking, finance or capital
          markets on their own websites.
        </p>
      </>
    ),
    related: [
      { href: "/notary-fee-calculator", label: "Notary fee and closing cost calculator" },
      { href: "/guides/lawyer-to-buy-property-costa-rica", label: "Do you need a lawyer to buy property in Costa Rica?" },
    ],
  },
  notary: {
    description:
      "Law firms in Costa Rica that offer notary services, with offices and languages, plus the legal minimum fees for common notarial acts and how to check a notary.",
    lead: "A notary in Costa Rica is a lawyer with an extra qualification and a public function. Deeds, powers of attorney, wills and certified copies all go through one, at fees the law sets.",
    body: (
      <>
        <p>
          The Código Notarial defines the notary as a law professional who specializes in notarial
          and registry law and is authorized to exercise a public function privately (articles 1
          and 2). To be one, a lawyer needs a postgraduate degree in the subject and at least two
          years as a member of the bar (article 3). Notaries are registered and supervised by the
          Dirección Nacional de Notariado, which also keeps the record of disciplinary sanctions
          (articles 21 and 23).
        </p>
        <p>
          The fee schedule sets minimums for everyday acts: ₡18,150 for each signature
          authenticated (article 92) and for each entry certified (article 91), ₡90,750 for a
          power of attorney that is not part of another deed (article 96), ₡121,000 for a will
          (article 97), and ₡60,500 for a notarial record drawn up in the office or ₡121,000
          outside it (article 89). Deeds with a value, such as a sale, follow the percentage scale
          in the <Link href="/notary-fee-calculator">calculator</Link>. The notary must tell you
          the fee before doing the work (article 61).
        </p>
        <p>
          The firms on this page say on their own websites that they offer notary services. Not every
          lawyer in a firm is a notary, so{" "}
          <Link href="/verify-a-lawyer">check the notary&rsquo;s registration</Link> by name before
          you sign.
        </p>
      </>
    ),
    related: [
      { href: "/guides/lawyer-vs-notary-costa-rica", label: "Lawyer or notary: who does what" },
      { href: "/verify-a-lawyer", label: "Verify a lawyer or notary" },
      { href: "/guides/power-of-attorney-costa-rica", label: "Power of attorney in Costa Rica" },
    ],
  },
  "central-valley": {
    description:
      "Law firms with offices in San José, Escazú, Santa Ana, Heredia and the rest of the Central Valley, with practice areas, languages and the date each was checked.",
    lead: "Most law firms in Costa Rica have their main office in or around San José, close to the courts, the National Registry and the immigration office.",
    body: (
      <>
        <p>
          The firms on this page state an office in the Central Valley on their own websites. In
          practice that means the capital itself, the western suburbs of Escazú and Santa Ana,
          where many business firms sit, the eastern side around San Pedro and Curridabat, and
          Heredia and Atenas farther out. Where a firm calls its office &ldquo;San José&rdquo; but
          gives an address in Escazú or Santa Ana, we list the town in the address.
        </p>
        <p>
          You do not need a lawyer in the town where your matter is. The offices that most legal
          work passes through are national ones based in the capital area: the National Registry
          for property and companies, the immigration office&rsquo;s headquarters, the bar
          association and the notary regulator. A property on the coast is registered in the same
          national registry as one in San José. What a local office adds is someone who can visit
          the land, the municipality and the local court.
        </p>
        <p>
          The list mixes large regional firms, whose websites describe corporate clients, with
          small offices that work mainly with individuals and families. The summary under each
          name says which is which in the firm&rsquo;s own terms. Use the{" "}
          <Link href="/lawyers">full directory</Link> to narrow the list by legal matter or
          language.
        </p>
      </>
    ),
    related: [
      { href: "/lawyers", label: "Search all listed firms by matter and language" },
      { href: "/guides/how-to-choose-a-lawyer-costa-rica", label: "How to choose a lawyer in Costa Rica" },
    ],
  },
  guanacaste: {
    description:
      "Law firms with offices in Guanacaste: Tamarindo, Flamingo, Nosara, Sámara, Playas del Coco and Liberia. Practice areas, languages and the date each was checked.",
    lead: "Guanacaste has the largest group of law offices outside the Central Valley, spread along the coast from Playas del Coco to Sámara and in Liberia, the provincial capital.",
    body: (
      <>
        <p>
          The firms on this page state an office in Guanacaste on their own websites. Some are
          local practices with one office in a beach town. Others are San José firms with a branch
          in Tamarindo, Flamingo or Nosara, which the listing shows by naming every office.
        </p>
        <p>
          Property is the reason most foreigners look for a lawyer here, and one rule matters more
          on this coast than anywhere inland. The maritime zone is the 200 meters measured inland
          from the ordinary high-tide line. It belongs to the State and cannot be sold (Ley 6043,
          articles 1 and 9). The first 50 meters are public. The other 150 meters can be held only
          under a concession granted by the municipality (articles 10, 39 and 40), and the law
          bars concessions to foreigners with less than five years of residence and to companies
          whose capital is more than half foreign-owned (article 47). Some beachfront land is
          fully titled because the law exempts coastal cities and property that was lawfully
          registered in private names (article 6).
        </p>
        <p>
          Ask any lawyer you speak to which of the two a property is, titled or concession, and
          ask to see it in the registry record. Then{" "}
          <Link href="/verify-a-lawyer">check the lawyer&rsquo;s license</Link>.
        </p>
      </>
    ),
    related: [
      { href: "/guides/lawyer-to-buy-property-costa-rica", label: "Do you need a lawyer to buy property in Costa Rica?" },
      { href: "/lawyers/real-estate", label: "Real estate lawyers in Costa Rica" },
    ],
  },
  "central-pacific": {
    description:
      "Law firms with offices on Costa Rica’s Central Pacific coast: Jacó, Herradura, Quepos, Manuel Antonio and Santa Teresa. Practice areas, languages, dates checked.",
    lead: "On the Central Pacific coast, law offices cluster in Jacó and Herradura, with a few in Quepos and Manuel Antonio and in Santa Teresa on the Nicoya Peninsula.",
    body: (
      <>
        <p>
          The firms on this page state an office in this region on their own websites. Several are
          branches of firms based in Escazú or San José, and the listing names all of a
          firm&rsquo;s offices so you can see where its main one is. We group Santa Teresa here
          because it belongs to Puntarenas province, although it is reached by a different road
          than Jacó and Quepos.
        </p>
        <p>
          Much of what is sold near these beaches is a concession, not titled land. A concession
          is a right to use a plot in the restricted part of the maritime zone. It is granted by
          the municipality, for no less than five and no more than twenty years, against a yearly
          payment called the canon, and it can be renewed (Ley 6043, articles 40, 41, 48 and 50).
          Registering or assigning a concession at the National Registry costs ₡1 per ₡1,000 of
          its value (Ley de Aranceles del Registro Público, article 2). A lawyer checking a
          concession looks at when it expires, whether the canon is paid up, and whether the buyer
          is someone the law allows to hold one.
        </p>
        <p>
          For a condominium, a house on titled land or a business, the checks are the ordinary
          ones described in the property guide below.
        </p>
      </>
    ),
    related: [
      { href: "/guides/lawyer-to-buy-property-costa-rica", label: "Do you need a lawyer to buy property in Costa Rica?" },
      { href: "/notary-fee-calculator", label: "Notary fee and closing cost calculator" },
    ],
  },
  "south-pacific": {
    description:
      "Law firms with offices on Costa Rica’s South Pacific coast: Dominical, Uvita and the Golfito area. Practice areas, languages and the date each listing was checked.",
    lead: "The South Pacific coast has few law offices. We found firms that state an office in Dominical, Uvita and Río Claro, near Golfito.",
    body: (
      <>
        <p>
          The list is short because it holds only firms whose own websites state an office in this
          region and whose details we could read there. Other offices exist in these towns without
          a working website, and we do not list a firm from someone else&rsquo;s description of it.
        </p>
        <p>
          A short list is less of a limit than it looks. A lawyer licensed in Costa Rica can act
          anywhere in the country, and the National Registry is a single national registry, so a
          firm from the Central Valley can handle a purchase in Ojochal or on the Osa Peninsula.
          What a nearby office adds is the ability to walk the land with you and to deal in person
          with the municipality.
        </p>
        <p>
          That local knowledge matters on this coast because of the shoreline rules. Nobody can
          occupy or claim rights over the first 50 meters from the high-tide line, the public
          zone, under any title (Ley 6043, article 20), and land in the maritime zone cannot be
          acquired by long possession (article 7). Ask any seller for the registered survey plan
          and have your lawyer confirm where the boundary runs.
        </p>
      </>
    ),
    related: [
      { href: "/lawyers/real-estate", label: "Real estate lawyers in Costa Rica" },
      { href: "/guides/lawyer-to-buy-property-costa-rica", label: "Do you need a lawyer to buy property in Costa Rica?" },
    ],
  },
};
