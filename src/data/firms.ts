import type { Firm } from "./firm-types";

/**
 * The listed firms, in id order. Every fact was read on the firm’s own website
 * (the `sources` pages) on `lastVerified`. `listedIn` is set only when the
 * firm’s own web address appears in that embassy’s published list.
 *
 * To add a firm: read docs in CLAUDE.md ("Adding a firm"), then add an entry
 * here. To correct or remove one, edit or delete its entry. Tests in
 * src/lib/firms.test.ts check every entry’s shape.
 */
export const firms: Firm[] = [
  {
    id: "acs-abogados",
    name: "ACS Abogados",
    website: "https://www.acsabogados.net/",
    offices: [
      { city: "San José", region: "central-valley" },
    ],
    practiceAreas: ["labor", "corporate", "litigation", "notary", "immigration", "criminal"],
    siteLanguages: ["es", "en"],
    statedLanguages: [],
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
      {
        label: "U.K. government list of lawyers (checked December 2026)",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
    ],
    summary:
      "San José law firm in Sabana Sur listing labor, corporate, civil, agrarian, notarial, commercial, immigration and criminal law, litigation and advice to foreign investors.",
    sources: [
      "https://www.acsabogados.net/contacto.html",
      "https://www.acsabogados.net/areas_practica.html",
      "https://www.acsabogados.net/",
    ],
    lastVerified: "2026-12-08",
    contact: {
      phone: "+50622315252",
      email: "info@acsabogados.net",
      page: "https://www.acsabogados.net/contacto.html",
      read: "2026-12-08",
    },
  },
  {
    id: "ag-legal",
    name: "AG Legal",
    website: "https://aglegal.com/",
    offices: [
      { city: "San José", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "estate", "litigation", "criminal", "labor", "ip"],
    siteLanguages: ["en", "es"],
    statedLanguages: ["en", "es"],
    otherCountries: ["Panama"],
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
      {
        label: "U.K. government list of lawyers (checked December 2026)",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
    ],
    summary:
      "San José law firm with a second office in Panama, listing corporate, real estate, immigration, labor, litigation, intellectual property, criminal law and wills and estates work.",
    sources: [
      "https://aglegal.com/location-costa-rica/",
      "https://aglegal.com/our-services/",
      "https://aglegal.com/history/",
      "https://aglegal.com/contact/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50622570006",
      email: "info@aglegal.com",
      page: "https://aglegal.com/contact/",
      read: "2026-12-08",
    },
  },
  {
    id: "aguilar-castillo-love",
    name: "Aguilar Castillo Love",
    website: "https://www.aguilarcastillolove.com/",
    offices: [
      { city: "San José", region: "central-valley" },
      { city: "Escazú", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "corporate", "tax", "litigation", "criminal", "labor", "ip", "banking"],
    siteLanguages: ["en"],
    statedLanguages: [],
    otherCountries: [
      "Bolivia",
      "Ecuador",
      "El Salvador",
      "Guatemala",
      "Honduras",
      "Nicaragua",
      "Panama",
      "Paraguay",
    ],
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
      {
        label: "U.K. government list of lawyers (checked December 2026)",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
    ],
    summary:
      "Latin American corporate law firm with offices in downtown San José and Escazú, listing corporate M&A, finance, tax, real estate, employment, dispute resolution, intellectual property and corporate criminal defense.",
    sources: [
      "https://www.aguilarcastillolove.com/our-offices",
      "https://www.aguilarcastillolove.com/our-practice-areas",
      "https://www.aguilarcastillolove.com/contact",
    ],
    lastVerified: "2026-12-07",
    // No email: the firm's page links info@ but prints inf@, so neither is recorded.
    contact: {
      phone: "+50622223838",
      page: "https://www.aguilarcastillolove.com/contact",
      read: "2026-12-08",
    },
  },
  {
    id: "allan-garro-law",
    name: "Allan Garro Law",
    website: "https://garrolaw.com/",
    // The site gives no office address, only the areas it covers, so no office is recorded.
    offices: [],
    practiceAreas: ["real-estate", "estate", "litigation", "corporate", "notary"],
    siteLanguages: ["en"],
    statedLanguages: [],
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
      {
        label: "U.K. government list of lawyers (checked December 2026)",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
    ],
    summary:
      "Law office of attorney and notary Allan Garro, listing real estate, wills and probate, litigation, corporate law, credit and collections, and notary services; its site gives no office address and names the Central Valley and both coasts as coverage areas.",
    sources: [
      "https://garrolaw.com/contact-us/",
      "https://garrolaw.com/practice-areas/",
      "https://garrolaw.com/about-us/",
    ],
    lastVerified: "2026-12-08",
    contact: {
      phone: "+50621001150",
      email: "allan@garrolaw.com",
      page: "https://garrolaw.com/contact-us/",
      read: "2026-12-08",
    },
  },
  {
    id: "alta",
    name: "ALTA",
    website: "https://altalegal.com/",
    offices: [
      { city: "San José", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "tax", "litigation", "labor", "ip", "banking"],
    siteLanguages: ["es", "en"],
    statedLanguages: [],
    otherCountries: ["Guatemala", "El Salvador", "Honduras"],
    listedIn: [
      {
        label: "U.K. government list of lawyers (checked December 2026)",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
      {
        label: "French Embassy list of lawyers (December 2025)",
        url: "https://cr.diplomatie.gouv.fr/fr/presence-francaise/liste-des-avocatsnotaires-et-medecins-connus-de-lambassade",
      },
    ],
    summary:
      "Regional business law firm with a San José office, listing corporate and transactional, banking, tax, real estate, labor and immigration, intellectual property and dispute resolution practices.",
    sources: [
      "https://altalegal.com/contacto/",
      "https://altalegal.com/areasdepractica/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50640362000",
      email: "costarica@altalegal.com",
      page: "https://altalegal.com/contacto/",
      read: "2026-12-08",
    },
  },
  {
    id: "american-law-partners",
    name: "American Law Partners",
    website: "https://americanlawpartners.com/",
    offices: [
      { city: "Escazú", region: "central-valley" },
      { city: "Heredia", region: "central-valley" },
      { city: "Jacó", region: "central-pacific" },
      { city: "Río Claro", region: "south-pacific" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "estate", "litigation", "notary"],
    siteLanguages: ["en"],
    statedLanguages: ["en", "es"],
    listedIn: [
      {
        label: "U.K. government list of lawyers (checked December 2026)",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
    ],
    summary:
      "English-speaking firm with its main office in Escazú and further offices in Heredia, Jacó and Río Claro, listing real estate, corporate, residency, notary, estate planning and dispute work.",
    sources: [
      "https://americanlawpartners.com/legal-services-law-offices-in-costa-rica/",
      "https://americanlawpartners.com/",
      "https://americanlawpartners.com/about-american-law-partners/",
      "https://americanlawpartners.com/contact-american-law-partners/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50660100003",
      whatsapp: "+50660100003",
      email: "info@americanlawpartners.com",
      page: "https://americanlawpartners.com/contact-american-law-partners/",
      read: "2026-12-08",
    },
  },
  {
    id: "angulo-ruiz-law",
    name: "Angulo Ruiz Law",
    website: "https://guanacastelaw.com/",
    offices: [
      { city: "Sámara", region: "guanacaste" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate"],
    siteLanguages: ["es", "en", "fr"],
    statedLanguages: ["fr", "en", "es"],
    listedIn: [
      {
        label: "French Embassy list of lawyers (December 2025)",
        url: "https://cr.diplomatie.gouv.fr/fr/presence-francaise/liste-des-avocatsnotaires-et-medecins-connus-de-lambassade",
      },
    ],
    summary:
      "Law office in Playa Sámara serving expatriates, listing immigration, business formation, real estate and legal document services in Spanish, English and French.",
    sources: ["https://guanacastelaw.com/"],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50660408395",
      email: "info@guanacastelaw.com",
      read: "2026-12-08",
    },
  },
  {
    id: "arias",
    name: "Arias",
    website: "https://ariaslaw.com/en",
    offices: [
      { city: "San José", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "tax", "family", "estate", "litigation", "labor", "ip", "banking", "notary"],
    siteLanguages: ["en", "es"],
    statedLanguages: [],
    otherCountries: ["Guatemala", "El Salvador", "Honduras", "Nicaragua", "Panama"],
    listedIn: [
      {
        label: "German Embassy list of lawyers and notaries (July 2026)",
        url: "https://san-jose.diplo.de/cr-de/service/anwaltsliste-2752696",
      },
    ],
    summary:
      "Central American law firm with a San José office, listing corporate, banking, tax, real estate, labor, litigation, intellectual property, immigration, family and notarial practices.",
    sources: [
      "https://ariaslaw.com/en/contact-us",
      "https://ariaslaw.com/en/practice-areas",
      "https://ariaslaw.com/en/about-us",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50640362800",
      email: "contact.costarica@ariaslaw.com",
      page: "https://ariaslaw.com/en/contact-us",
      read: "2026-12-08",
    },
  },
  {
    id: "arturo-blanco-law-office",
    name: "Arturo Blanco Law Office",
    website: "https://arturoblancolaw.com/",
    offices: [
      { city: "Curridabat", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "corporate", "tax", "estate", "litigation", "ip"],
    siteLanguages: ["en", "es"],
    statedLanguages: [],
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
    ],
    summary:
      "Curridabat attorney and notary practice for personal and business clients, listing estate and probate, taxes, corporate law, real estate, collections, mediation and arbitration, and maritime-zone property.",
    sources: [
      "https://arturoblancolaw.com/contact-us/",
      "https://arturoblancolaw.com/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50622832020",
      email: "ablanco@arturoblancolaw.com",
      page: "https://arturoblancolaw.com/contact-us/",
      read: "2026-12-08",
    },
  },
  {
    id: "av-law-firm",
    name: "AV Law Firm",
    website: "https://avlegalfirm.com/",
    offices: [
      { city: "Uvita", region: "south-pacific" },
      { city: "San Isidro, Pérez Zeledón", region: "south-pacific" },
    ],
    practiceAreas: ["real-estate", "corporate", "tax", "labor", "criminal"],
    siteLanguages: ["en"],
    statedLanguages: [],
    founded: 1998,
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
    ],
    summary:
      "Law firm with offices in Uvita and San Isidro de Pérez Zeledón, founded in 1998, listing civil, labor, real estate, tax, corporate and criminal law.",
    sources: [
      "https://avlegalfirm.com/",
    ],
    lastVerified: "2026-12-08",
    contact: {
      phone: "+50627438345",
      whatsapp: "+50688116137",
      email: "info@avlegalfirm.com",
      read: "2026-12-08",
    },
  },
  {
    id: "bds-asesores",
    name: "BDS Asesores",
    website: "https://www.bdsasesores.com/",
    offices: [
      { city: "Tibás", region: "central-valley" },
    ],
    practiceAreas: ["labor", "litigation"],
    siteLanguages: ["es", "en"],
    statedLanguages: [],
    otherCountries: ["El Salvador", "Panama", "Dominican Republic", "Honduras", "Guatemala", "Nicaragua"],
    listedIn: [
      {
        label: "Italian Embassy list of reference lawyers",
        url: "https://ambsanjose.esteri.it/it/servizi-consolari-e-visti/servizi-per-il-cittadino-italiano/lista-dei-legali-di-riferimento/",
      },
    ],
    summary:
      "Labor and employment law firm with its Costa Rica office in Colima de Tibás, advising private employers and public institutions and handling labor litigation, with offices in six other countries of the region.",
    sources: [
      "https://www.bdsasesores.com/contacto/",
      "https://www.bdsasesores.com/servicios/practica-laboral-privado/",
      "https://www.bdsasesores.com/servicios/practica-laboral-publico-bds/",
      "https://www.bdsasesores.com/",
    ],
    lastVerified: "2026-12-08",
    contact: {
      phone: "+50625453600",
      whatsapp: "+50670173193",
      email: "contactenos@bdsasesores.com",
      page: "https://www.bdsasesores.com/contacto/",
      read: "2026-12-08",
    },
  },
  {
    id: "bga-abogados",
    name: "BGA Abogados",
    website: "https://bgacorp.com/",
    offices: [
      { city: "Curridabat", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "family", "estate", "litigation", "criminal", "labor", "ip", "notary"],
    siteLanguages: ["es", "en"],
    statedLanguages: ["en"],
    founded: 1997,
    summary:
      "Curridabat firm that describes itself as focused on corporate law and litigation and also lists family, inheritance and probate, immigration, criminal, labor and notary services.",
    sources: [
      "https://bgacorp.com/en/contact/",
      "https://bgacorp.com/en/home/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50622800606",
      email: "info@bgacorp.com",
      page: "https://bgacorp.com/en/contact/",
      read: "2026-12-08",
    },
  },
  {
    id: "blp",
    name: "BLP",
    website: "https://blplegal.com/",
    offices: [
      { city: "Escazú", region: "central-valley" },
      { city: "Herradura", region: "central-pacific" },
      { city: "Flamingo", region: "guanacaste" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "tax", "estate", "litigation", "labor", "ip", "banking"],
    siteLanguages: ["en", "es"],
    statedLanguages: [],
    otherCountries: ["El Salvador", "Guatemala", "Honduras", "Nicaragua", "Spain"],
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
      {
        label: "U.K. government list of lawyers (checked December 2026)",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
      {
        label: "German Embassy list of lawyers and notaries (July 2026)",
        url: "https://san-jose.diplo.de/cr-de/service/anwaltsliste-2752696",
      },
      {
        label: "Italian Embassy list of reference lawyers",
        url: "https://ambsanjose.esteri.it/it/servizi-consolari-e-visti/servizi-per-il-cittadino-italiano/lista-dei-legali-di-riferimento/",
      },
    ],
    summary:
      "Regional business law firm with Costa Rican offices in Escazú, Herradura and Flamingo, listing corporate, banking, tax, real estate, labor, dispute resolution, intellectual property and estate planning.",
    sources: [
      "https://blplegal.com/countries/costa-rica/",
      "https://blplegal.com/practice-areas/",
    ],
    lastVerified: "2026-12-07",
  },
  {
    id: "briglia-abogados",
    name: "Briglia Abogados",
    website: "https://brigliaabogados.com/",
    offices: [
      { city: "San José", region: "central-valley" },
      { city: "Liberia", region: "guanacaste" },
    ],
    practiceAreas: ["corporate", "family", "litigation", "criminal", "notary"],
    siteLanguages: ["es"],
    statedLanguages: [],
    summary:
      "Criminal-defense practice with offices given as San José and Liberia, also listing family law, corporate advice, civil proceedings and notarial services; Spanish-only site.",
    sources: [
      "https://brigliaabogados.com/contacto/",
      "https://brigliaabogados.com/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50622534228",
      whatsapp: "+50688509898",
      email: "gregoriodirector@brigliaabogados.com",
      page: "https://brigliaabogados.com/contacto/",
      read: "2026-12-08",
    },
  },
  {
    id: "bufete-alternativo",
    name: "Bufete Alternativo",
    website: "https://bufetealternativo.com/",
    offices: [
      { city: "Escazú", region: "central-valley" },
      { city: "Liberia", region: "guanacaste" },
    ],
    practiceAreas: ["family", "labor", "immigration", "notary", "corporate", "tax"],
    siteLanguages: ["es", "en"],
    statedLanguages: [],
    founded: 2012,
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
    ],
    summary:
      "Law firm founded in 2012 with offices in Escazú and Liberia, listing family, labor and administrative, immigration and relocation, notarial, corporate and tax services, and running a mediation center, Centro BA-RAC.",
    sources: [
      "https://bufetealternativo.com/es/contacto/",
      "https://bufetealternativo.com/es/areas-de-servicio/",
      "https://bufetealternativo.com/es/nosotros/",
    ],
    lastVerified: "2026-12-08",
    contact: {
      phone: "+50622968539",
      whatsapp: "+50686773971",
      email: "rac@bufetealternativo.com",
      page: "https://bufetealternativo.com/es/contacto/",
      read: "2026-12-08",
    },
  },
  {
    id: "bufete-carro-asociados",
    name: "Bufete Carro y Asociados",
    website: "https://www.bufete-carro.com/",
    offices: [
      { city: "Escazú", region: "central-valley" },
    ],
    practiceAreas: ["labor", "notary"],
    siteLanguages: ["es", "en"],
    statedLanguages: [],
    listedIn: [
      {
        label: "U.K. government list of lawyers (checked December 2026)",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
    ],
    summary:
      "Escazú law firm devoted to labor and employment law: advice to employers, labor audits, internal rules and labor litigation, plus notarial services.",
    sources: [
      "https://www.bufete-carro.com/cont%C3%A1ctenos",
      "https://www.bufete-carro.com/servicios-laborales",
      "https://www.bufete-carro.com/servicios-corporativos",
    ],
    lastVerified: "2026-12-08",
    contact: {
      // One link on the contact page still points at a site-builder placeholder address;
      // the address printed everywhere, and linked correctly beside it, is this one.
      phone: "+50640554800",
      email: "informacion@bufetecarro.com",
      page: "https://www.bufete-carro.com/cont%C3%A1ctenos",
      read: "2026-12-08",
    },
  },
  {
    id: "bufete-de-costa-rica",
    name: "Bufete de Costa Rica",
    website: "https://bufetedecostarica.com/",
    offices: [
      { city: "San Rafael de Heredia", region: "central-valley" },
    ],
    practiceAreas: ["corporate", "tax", "family", "estate", "litigation", "criminal", "labor", "notary"],
    siteLanguages: ["es"],
    statedLanguages: [],
    summary:
      "Heredia office of lawyers and notaries litigating criminal, civil, family, labor, commercial and tax matters and offering notarial acts such as deeds, powers of attorney and wills.",
    sources: ["https://bufetedecostarica.com/"],
    lastVerified: "2026-12-07",
    contact: {
      whatsapp: "+50663931738",
      read: "2026-12-08",
    },
  },
  {
    id: "central-law",
    name: "Central Law",
    website: "https://central-law.com/",
    offices: [
      { city: "San José", region: "central-valley" },
      { city: "Escazú", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "tax", "litigation", "criminal", "labor", "ip", "banking"],
    siteLanguages: ["es", "en"],
    statedLanguages: [],
    founded: 2003,
    otherCountries: [
      "Guatemala",
      "El Salvador",
      "Honduras",
      "Nicaragua",
      "Panama",
      "Dominican Republic",
    ],
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
      {
        label: "U.K. government list of lawyers (checked December 2026)",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
      {
        label: "French Embassy list of lawyers (December 2025)",
        url: "https://cr.diplomatie.gouv.fr/fr/presence-francaise/liste-des-avocatsnotaires-et-medecins-connus-de-lambassade",
      },
    ],
    summary:
      "Regional law firm with offices in Los Yoses, San José, and Escazú, listing corporate, tax, labor, immigration, banking, real estate, intellectual property, arbitration and litigation, and economic criminal law.",
    sources: [
      "https://central-law.com/portfolio/central-law-costa-rica/",
      "https://central-law.com/practice-area/",
      "https://central-law.com/contact-us/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50622247800",
      email: "info@central-law.com",
      page: "https://central-law.com/contact-us/",
      read: "2026-12-08",
    },
  },
  {
    id: "clare-facio-legal",
    name: "Clare Facio Legal",
    website: "https://clarefacio.com/",
    offices: [
      { city: "San José", region: "central-valley" },
      { city: "Tamarindo", region: "guanacaste" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "tax", "family", "criminal", "labor", "ip", "notary"],
    siteLanguages: ["es", "en", "fr"],
    statedLanguages: ["es", "en", "fr", "pt"],
    founded: 2019,
    listedIn: [
      {
        label: "U.K. government list of lawyers (checked December 2026)",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
      {
        label: "French Embassy list of lawyers (December 2025)",
        url: "https://cr.diplomatie.gouv.fr/fr/presence-francaise/liste-des-avocatsnotaires-et-medecins-connus-de-lambassade",
      },
    ],
    summary:
      "Law firm with offices in San José and Tamarindo listing business, real estate, tax, intellectual property, criminal, labor, family, immigration and notarial services, with a site in three languages.",
    sources: [
      "https://clarefacio.com/en/",
      "https://clarefacio.com/en/our-team/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50640520600",
      whatsapp: "+50640520600",
      email: "info@clarefacio.com",
      read: "2026-12-08",
    },
  },
  {
    id: "colbs-estudio-legal",
    name: "COLBS Estudio Legal",
    website: "https://www.colbs.cr/",
    offices: [
      { city: "San José", region: "central-valley" },
    ],
    practiceAreas: ["corporate", "real-estate", "immigration", "labor", "ip", "banking", "tax", "litigation", "notary"],
    siteLanguages: ["en"],
    statedLanguages: [],
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
      {
        label: "U.K. government list of lawyers (checked December 2026)",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
    ],
    summary:
      "San José law firm in Sabana Norte listing corporate law and mergers, real estate, immigration, labor, intellectual property, banking and financial compliance, tax compliance, dispute resolution and notary services.",
    sources: [
      "https://www.colbs.cr/contacts",
      "https://www.colbs.cr/areas-of-practice",
      "https://www.colbs.cr/",
    ],
    lastVerified: "2026-12-08",
    contact: {
      phone: "+50647006400",
      email: "info@colbs.cr",
      page: "https://www.colbs.cr/contacts",
      read: "2026-12-08",
    },
  },
  {
    id: "consortium-legal",
    name: "Consortium Legal",
    website: "https://consortiumlegal.com/",
    offices: [
      { city: "Escazú", region: "central-valley" },
      { city: "San José", region: "central-valley" },
      { city: "Liberia", region: "guanacaste" },
      { city: "Playa Hermosa", region: "guanacaste" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "tax", "estate", "litigation", "criminal", "labor", "ip", "banking"],
    siteLanguages: ["es", "en"],
    statedLanguages: [],
    otherCountries: ["Guatemala", "El Salvador", "Honduras", "Nicaragua"],
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
    ],
    summary:
      "Central American law firm with four Costa Rican offices, listing corporate, banking, tax, real estate, labor, litigation and arbitration, criminal, immigration, intellectual property and family wealth practices.",
    sources: [
      "https://consortiumlegal.com/contacto/",
      "https://consortiumlegal.com/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50622890750",
      email: "costarica@consortiumlegal.com",
      page: "https://consortiumlegal.com/contacto/",
      read: "2026-12-08",
    },
  },
  {
    id: "cpg-legal",
    name: "CPG Legal",
    website: "https://pirielegal.com/",
    offices: [
      { city: "Escazú", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "family", "estate", "litigation", "criminal", "labor", "notary"],
    siteLanguages: ["en", "es"],
    statedLanguages: ["en", "es"],
    summary:
      "Bilingual Escazú law firm centered on family and civil litigation, also listing criminal and labor litigation, corporate, real estate, immigration, notary services and wills and probate.",
    sources: [
      "https://pirielegal.com/contact/",
      "https://pirielegal.com/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50688372631",
      whatsapp: "+50688372631",
      email: "cpirie@pirielegal.com",
      page: "https://pirielegal.com/contact/",
      read: "2026-12-08",
    },
  },
  {
    id: "dentons",
    name: "Dentons",
    website: "https://www.dentons.com/en/global-presence/central-america/",
    offices: [
      { city: "Santa Ana", region: "central-valley" },
      { city: "Liberia", region: "guanacaste" },
    ],
    practiceAreas: ["real-estate", "corporate", "tax", "litigation", "labor", "ip", "banking"],
    siteLanguages: ["en", "es"],
    statedLanguages: [],
    otherCountries: ["Guatemala", "El Salvador", "Honduras", "Nicaragua", "Panama"],
    summary:
      "Costa Rican practice of a global law firm with offices in Santa Ana and Liberia, listing corporate, banking and finance, tax, real estate, labor, intellectual property and litigation.",
    sources: [
      "https://www.dentons.com/en/global-presence/latin-america-and-the-caribbean/costa-rica/san-jose",
      "https://www.dentons.com/en/global-presence/latin-america-and-the-caribbean/costa-rica",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50625039800",
      read: "2026-12-08",
    },
  },
  {
    id: "despacho-tiffer",
    name: "Despacho Legal del Prof. Dr. Carlos Tiffer",
    website: "https://www.doctortiffer.com/",
    offices: [
      { city: "San José", region: "central-valley" },
    ],
    practiceAreas: ["criminal"],
    siteLanguages: ["es", "de"],
    statedLanguages: ["es", "de", "en"],
    founded: 1983,
    listedIn: [
      {
        label: "German Embassy list of lawyers and notaries (July 2026)",
        url: "https://san-jose.diplo.de/cr-de/service/anwaltsliste-2752696",
      },
    ],
    summary:
      "Small San José law office devoted mainly to criminal law, including defense, private prosecutions, appeals, extradition and prison matters, with a Spanish and German website.",
    sources: [
      "https://www.doctortiffer.com/contactenos.htm",
      "https://www.doctortiffer.com/practica.htm",
      "https://www.doctortiffer.com/oficina.htm",
      "https://www.doctortiffer.com/index2.html",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50622335359",
      email: "carlos@doctortiffer.com",
      page: "https://www.doctortiffer.com/contactenos.htm",
      read: "2026-12-08",
    },
  },
  {
    id: "ecija-costa-rica",
    name: "ECIJA Costa Rica",
    website: "https://www.ecija.com/cr/",
    offices: [
      { city: "Escazú", region: "central-valley" },
      { city: "Flamingo", region: "guanacaste" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "tax", "family", "estate", "litigation", "criminal", "labor", "ip", "banking"],
    siteLanguages: ["es", "en"],
    statedLanguages: [],
    otherCountries: [
      "Spain",
      "Portugal",
      "Argentina",
      "Brazil",
      "Chile",
      "Colombia",
      "Dominican Republic",
      "Ecuador",
      "El Salvador",
      "Guatemala",
      "Honduras",
      "Mexico",
      "Nicaragua",
      "Panama",
      "Peru",
      "Puerto Rico",
      "Uruguay",
    ],
    summary:
      "Costa Rican office of a Spanish-origin international firm, based in Escazú with a Flamingo office, listing corporate, labor, tax, banking, real estate, technology, dispute resolution, immigration and family practices.",
    sources: [
      "https://www.ecija.com/presencia-internacional/costa-rica/",
      "https://www.ecija.com/cr/nuestros-servicios/",
      "https://www.ecija.com/cr/contacto-costa-rica/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50640001141",
      email: "hola.costarica@ecija.com",
      page: "https://www.ecija.com/cr/contacto-costa-rica/",
      read: "2026-12-08",
    },
  },
  {
    id: "erp-lawyers-associates",
    name: "ERP Lawyers & Associates",
    website: "https://erplawyers.com/",
    offices: [
      { city: "San José", region: "central-valley" },
      { city: "Jacó", region: "central-pacific" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "family", "estate", "labor", "ip", "notary"],
    siteLanguages: ["es", "en", "fr"],
    statedLanguages: [],
    listedIn: [
      {
        label: "U.K. government list of lawyers (checked December 2026)",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
    ],
    summary:
      "Law firm with offices in San José and Jacó listing commercial, labor, real estate, notarial, family, immigration and succession law for companies and individuals.",
    sources: [
      "https://erplawyers.com/en/home",
      "https://erplawyers.com/en/companies",
      "https://erplawyers.com/contacto",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50625201122",
      whatsapp: "+50687231122",
      email: "info@erplawyers.com",
      page: "https://erplawyers.com/contacto",
      read: "2026-12-08",
    },
  },
  {
    id: "facio-canas",
    name: "Facio & Cañas",
    website: "https://www.fayca.com/",
    offices: [
      { city: "San José", region: "central-valley" },
      { city: "Santa Teresa", region: "central-pacific" },
      { city: "Playa Conchal", region: "guanacaste" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "tax", "family", "estate", "litigation", "criminal", "labor", "ip", "banking", "notary"],
    siteLanguages: ["en", "es"],
    statedLanguages: [],
    founded: 1942,
    listedIn: [
      {
        label: "U.K. government list of lawyers (checked December 2026)",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
    ],
    summary:
      "Costa Rican law firm with a San José head office and offices in Santa Teresa and Playa Conchal, listing corporate, tax, banking, real estate, litigation, labor, family and notarial practices.",
    sources: [
      "https://www.fayca.com/contact-us",
      "https://www.fayca.com/practice-areas",
      "https://www.fayca.com/legacy",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50622833030",
      email: "contacto@fayca.com",
      page: "https://www.fayca.com/contact-us",
      read: "2026-12-08",
    },
  },
  {
    id: "ferris-asociados",
    name: "Ferris & Asociados",
    website: "https://www.ferriscr.com/",
    offices: [
      { city: "Escazú", region: "central-valley" },
    ],
    practiceAreas: ["notary", "corporate", "tax", "real-estate", "litigation", "criminal", "banking", "estate", "labor"],
    siteLanguages: ["es"],
    statedLanguages: [],
    listedIn: [
      {
        label: "German Embassy list of lawyers and notaries (July 2026)",
        url: "https://san-jose.diplo.de/cr-de/service/anwaltsliste-2752696",
      },
    ],
    summary:
      "San Rafael de Escazú law firm listing notarial work, corporate law, trusts, commercial contracts, tax structures, urban and condominium law, litigation and arbitration, criminal law, banking, estate planning and labor law.",
    sources: [
      "https://www.ferriscr.com/contacto/",
      "https://www.ferriscr.com/servicios/",
      "https://www.ferriscr.com/",
    ],
    lastVerified: "2026-12-08",
    contact: {
      phone: "+50625882505",
      email: "info@ferriscr.com",
      page: "https://www.ferriscr.com/contacto/",
      read: "2026-12-08",
    },
  },
  {
    id: "fortuna-lawyer",
    name: "Fortuna Lawyer",
    website: "https://fortunalawyer.com/",
    offices: [
      { city: "La Fortuna", region: "northern" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "estate", "litigation", "criminal", "labor", "notary"],
    siteLanguages: ["en", "es"],
    statedLanguages: ["en", "es"],
    summary:
      "Solo attorney and notary office in La Fortuna listing real estate, residency, notarial, corporate, wills and estate, and court litigation services.",
    sources: [
      "https://fortunalawyer.com/contact",
      "https://fortunalawyer.com/services",
      "https://fortunalawyer.com/about",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50686572662",
      whatsapp: "+50686572662",
      email: "berlan@fortunalawyer.com",
      page: "https://fortunalawyer.com/contact",
      read: "2026-12-08",
    },
  },
  {
    id: "fragomen",
    name: "Fragomen",
    website: "https://www.fragomen.com/",
    offices: [
      { city: "Escazú", region: "central-valley" },
    ],
    practiceAreas: ["immigration"],
    siteLanguages: ["en"],
    statedLanguages: [],
    otherCountries: [
      "Argentina",
      "Australia",
      "Belgium",
      "Brazil",
      "Canada",
      "Chile",
      "China",
      "Colombia",
      "France",
      "Germany",
      "Guatemala",
      "Hong Kong SAR",
      "India",
      "Ireland",
      "Kenya",
      "Malaysia",
      "Mexico",
      "Netherlands",
      "New Zealand",
      "Panama",
      "Peru",
      "Qatar",
      "Saudi Arabia",
      "Singapore",
      "South Africa",
      "Switzerland",
      "Thailand",
      "United Arab Emirates",
      "United Kingdom",
      "United States",
      "Uruguay",
      "Venezuela",
    ],
    summary:
      "Costa Rica office of an international immigration-only firm, handling residency, work permits, visas and citizenship matters for companies and individuals.",
    sources: ["https://www.fragomen.com/offices/san-jose.html"],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50641056500",
      read: "2026-12-08",
    },
  },
  {
    id: "funes-matthys",
    name: "Funes & Matthys",
    website: "https://www.funes-matthys.com/",
    offices: [
      { city: "Escazú", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "immigration", "estate", "corporate"],
    siteLanguages: ["en", "es", "fr"],
    statedLanguages: [],
    listedIn: [
      {
        label: "German Embassy list of lawyers and notaries (July 2026)",
        url: "https://san-jose.diplo.de/cr-de/service/anwaltsliste-2752696",
      },
    ],
    summary:
      "Escazú law firm focused on property purchases by foreign investors: due diligence, purchase agreements and title transfers, plus asset protection, corporate structures, immigration services and wills.",
    sources: [
      "https://www.funes-matthys.com/en",
      "https://www.funes-matthys.com/en/services",
      "https://www.funes-matthys.com/en/about",
    ],
    lastVerified: "2026-12-08",
    contact: {
      phone: "+50625199630",
      email: "notificaciones@funes-matthys.com",
      page: "https://www.funes-matthys.com/en",
      read: "2026-12-08",
    },
  },
  {
    id: "garciabodan",
    name: "GarciaBodan",
    website: "https://garciabodan.com/",
    offices: [
      { city: "Escazú", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "corporate", "tax", "litigation", "labor", "ip", "banking"],
    siteLanguages: ["es", "en"],
    statedLanguages: [],
    otherCountries: ["Guatemala", "Nicaragua", "El Salvador", "Honduras"],
    summary:
      "Central American business law firm with a Costa Rican office in Escazú, listing corporate and transactional, tax, banking and finance, litigation and arbitration, intellectual property, real estate and labor.",
    sources: [
      "https://garciabodan.com/oficinas/",
      "https://garciabodan.com/areas-de-practica/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50640016878",
      page: "https://garciabodan.com/contactanos/",
      read: "2026-12-08",
    },
  },
  {
    id: "glc-abogados",
    name: "GLC Abogados",
    website: "https://glcabogados.com/",
    offices: [
      { city: "Escazú", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "family", "litigation", "labor", "ip"],
    siteLanguages: ["es", "en"],
    statedLanguages: [],
    listedIn: [
      {
        label: "German Embassy list of lawyers and notaries (July 2026)",
        url: "https://san-jose.diplo.de/cr-de/service/anwaltsliste-2752696",
      },
    ],
    summary:
      "Business-oriented law firm that also advises individuals, listing company formation, trademarks, labor, immigration, real estate, litigation and family law including divorce and custody.",
    sources: [
      "https://glcabogados.com/solicitar-informacion/",
      "https://glcabogados.com/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50621053100",
      whatsapp: "+50671785533",
      email: "info@glcabogados.com",
      page: "https://glcabogados.com/solicitar-informacion/",
      read: "2026-12-08",
    },
  },
  {
    id: "global-legal-advisors",
    name: "Global Legal Advisors",
    website: "https://glalegal.com/",
    offices: [
      { city: "Escazú", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "notary", "litigation"],
    siteLanguages: ["en"],
    statedLanguages: [],
    founded: 2000,
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
    ],
    summary:
      "Escazú law firm, also known as GLA, founded in 2000 and listing civil and commercial law, trust and escrow, real estate, notary services, relocation services, and litigation and conflict resolution.",
    sources: [
      "https://glalegal.com/contact-us/",
      "https://glalegal.com/practice-areas/",
      "https://glalegal.com/",
    ],
    lastVerified: "2026-12-08",
    contact: {
      phone: "+50640100600",
      email: "info@glalegal.com",
      page: "https://glalegal.com/contact-us/",
      read: "2026-12-08",
    },
  },
  {
    id: "gm-attorneys",
    name: "GM Attorneys",
    website: "https://gmattorneyscr.com/",
    offices: [
      { city: "Flamingo", region: "guanacaste" },
      { city: "Tamarindo", region: "guanacaste" },
      { city: "Nosara", region: "guanacaste" },
      { city: "San José", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "tax", "estate", "litigation", "ip", "notary"],
    siteLanguages: ["en", "es"],
    statedLanguages: ["en", "es", "pt"],
    founded: 1978,
    summary:
      "Law firm with offices in Flamingo, Tamarindo, Nosara and San José that lists real estate, corporate, immigration, estate planning, tax, notary, dispute resolution and intellectual property services.",
    sources: [
      "https://gmattorneyscr.com/",
      "https://gmattorneyscr.com/practice-areas",
      "https://gmattorneyscr.com/contact-us",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50641084070",
      whatsapp: "+50626532155",
      email: "info@gmattorneyscr.com",
      page: "https://gmattorneyscr.com/contact-us",
      read: "2026-12-08",
    },
  },
  {
    id: "guanacaste-legal",
    name: "Guanacaste Legal",
    website: "https://www.guanacastelegal.com/",
    offices: [
      { city: "Sámara", region: "guanacaste" },
    ],
    practiceAreas: ["real-estate", "corporate", "estate", "notary"],
    siteLanguages: ["en"],
    statedLanguages: ["en", "es"],
    summary:
      "Attorney and notary practice based in Sámara focused on real estate transactions, listing due diligence, corporate and trust structures, closings and estate planning.",
    sources: [
      "https://www.guanacastelegal.com/samara-real-estate-lawyer",
      "https://www.guanacastelegal.com/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50689647536",
      email: "info@guanacastelegal.com",
      read: "2026-12-08",
    },
  },
  {
    id: "guardia-cubero",
    name: "Guardia & Cubero",
    website: "https://www.guardiacubero.com/",
    offices: [
      { city: "Escazú", region: "central-valley" },
    ],
    practiceAreas: ["corporate", "ip", "litigation", "immigration", "labor", "tax"],
    siteLanguages: ["es"],
    statedLanguages: ["es", "en"],
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
    ],
    summary:
      "San Rafael de Escazú law and notary firm listing commercial and corporate law, foreign investment and free trade zones, intellectual property, administrative, constitutional and agrarian law, competition and consumer law, and litigation.",
    sources: [
      "https://www.guardiacubero.com/contacto.php",
      "https://www.guardiacubero.com/areas.php",
      "https://www.guardiacubero.com/miembros.php",
      "https://www.guardiacubero.com/",
    ],
    lastVerified: "2026-12-08",
    contact: {
      phone: "+50622884999",
      email: "info@guardiacubero.com",
      page: "https://www.guardiacubero.com/contacto.php",
      read: "2026-12-08",
    },
  },
  {
    id: "hulbert-volio-abogados",
    name: "Hulbert Volio Abogados",
    website: "https://hulbertvolio.com/",
    offices: [
      { city: "Santa Ana", region: "central-valley" },
    ],
    practiceAreas: ["corporate", "banking", "real-estate", "litigation", "criminal", "ip"],
    siteLanguages: ["es", "en"],
    statedLanguages: [],
    founded: 2011,
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
    ],
    summary:
      "Santa Ana law firm founded in 2011, listing corporate law, banking and finance, real estate investment and development, litigation and arbitration, criminal law, intellectual property, energy, telecommunications and competition law.",
    sources: [
      "https://hulbertvolio.com/",
      "https://hulbertvolio.com/areas-de-practica/",
      "https://hulbertvolio.com/en/",
    ],
    lastVerified: "2026-12-08",
    contact: {
      phone: "+50622055000",
      whatsapp: "+50688202626",
      email: "info@hulbertvolio.com",
      read: "2026-12-08",
    },
  },
  {
    id: "ila-legal",
    name: "ILA Legal",
    website: "https://ilacr.com/",
    offices: [
      { city: "San José", region: "central-valley" },
      { city: "Playas del Coco", region: "guanacaste" },
    ],
    practiceAreas: ["real-estate", "immigration", "banking", "litigation", "corporate"],
    siteLanguages: ["en"],
    statedLanguages: [],
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
    ],
    summary:
      "Law firm, in full Investment Law Associates, with offices in San José and Playas del Coco, listing real estate, immigration, investment and banking transactions, litigation and dispute resolution, and corporate law.",
    sources: [
      "https://ilacr.com/contact/",
      "https://ilacr.com/services/",
      "https://ilacr.com/about/",
    ],
    lastVerified: "2026-12-08",
    contact: {
      phone: "+50626700068",
      email: "info@ilacr.com",
      page: "https://ilacr.com/contact/",
      read: "2026-12-08",
    },
  },
  {
    id: "invicta-legal",
    name: "Invicta Legal",
    website: "https://www.invicta.legal/",
    offices: [
      { city: "Escazú", region: "central-valley" },
      { city: "Tamarindo", region: "guanacaste" },
      { city: "Nosara", region: "guanacaste" },
      { city: "Santa Teresa", region: "central-pacific" },
      { city: "Quepos", region: "central-pacific" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "litigation", "labor", "ip", "banking"],
    siteLanguages: ["en", "es"],
    statedLanguages: [],
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
      {
        label: "U.K. government list of lawyers (checked December 2026)",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
    ],
    summary:
      "Costa Rican firm naming Escazú and four coastal locations, listing banking and finance, corporate and commercial, employment, immigration, intellectual property, litigation, mergers and acquisitions, real estate and hospitality.",
    sources: [
      "https://www.invicta.legal/",
      "https://www.invicta.legal/practice-areas/",
      "https://www.invicta.legal/contact/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50640565050",
      page: "https://www.invicta.legal/contact/",
      read: "2026-12-08",
    },
  },
  {
    id: "jara-rico",
    name: "Jara Rico",
    website: "https://jararicofirm.com/",
    offices: [
      { city: "San José", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "tax", "family", "estate", "litigation", "criminal", "labor", "notary"],
    siteLanguages: ["es", "en"],
    statedLanguages: ["en"],
    summary:
      "San José general-practice firm on Paseo Colón with family law and criminal defense at the front of its list, plus immigration, corporate, real estate, civil, labor, tax and notarial services.",
    sources: [
      "https://jararicofirm.com/contactenos/",
      "https://jararicofirm.com/en/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50622210122",
      whatsapp: "+50687462888",
      page: "https://jararicofirm.com/contactenos/",
      read: "2026-12-08",
    },
  },
  {
    id: "kelso-legal",
    name: "Kelso.Legal",
    website: "https://www.kelso.legal/",
    offices: [
      { city: "Liberia", region: "guanacaste" },
    ],
    practiceAreas: ["real-estate", "corporate", "labor", "ip", "notary"],
    siteLanguages: ["en", "es", "fr"],
    statedLanguages: ["es", "en", "fr"],
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
    ],
    summary:
      "Law firm in Liberia, Guanacaste, listing real estate, business structuring, contracts, employment, intellectual property and notary services, with a site in English, Spanish and French.",
    sources: ["https://www.kelso.legal/"],
    lastVerified: "2026-12-07",
    // No phone: the firm's page prints 2665-0463 but its link dials 2666-0463, so neither is recorded.
    contact: {
      whatsapp: "+50683435353",
      email: "info@kelso.legal",
      read: "2026-12-08",
    },
  },
  {
    id: "lam-legal",
    name: "LAM Legal",
    website: "https://www.lamcr.com/",
    offices: [
      { city: "Uvita", region: "south-pacific" },
    ],
    practiceAreas: ["real-estate", "corporate", "notary"],
    siteLanguages: ["en", "es"],
    statedLanguages: ["en"],
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
    ],
    summary:
      "Uvita law and notary office focused on property purchases and sales, due diligence, company formation, contracts and notarial services.",
    sources: [
      "https://www.lamcr.com/contact",
      "https://www.lamcr.com/services",
      "https://www.lamcr.com/about",
    ],
    lastVerified: "2026-12-08",
    contact: {
      phone: "+50686124000",
      email: "info@lamcr.com",
      page: "https://www.lamcr.com/contact",
      read: "2026-12-08",
    },
  },
  {
    id: "lang-asociados",
    name: "Lang & Asociados",
    website: "https://langcr.com/",
    offices: [
      { city: "Santa Ana", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "litigation", "labor", "ip"],
    siteLanguages: ["en", "es"],
    statedLanguages: ["es", "en", "fr", "it"],
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
      {
        label: "French Embassy list of lawyers (December 2025)",
        url: "https://cr.diplomatie.gouv.fr/fr/presence-francaise/liste-des-avocatsnotaires-et-medecins-connus-de-lambassade",
      },
    ],
    summary:
      "Santa Ana firm advising multinational companies and foreign investors, listing corporate and M&A, real estate, free trade zones, labor, intellectual property, immigration and litigation services.",
    sources: [
      "https://langcr.com/contact/",
      "https://langcr.com/services/",
      "https://langcr.com/the-firm/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50621036000",
      email: "info@langcr.com",
      page: "https://langcr.com/contact/",
      read: "2026-12-08",
    },
  },
  {
    id: "law-costa-rica",
    name: "Law Costa Rica",
    website: "https://www.law-costarica.com/en/index.php",
    offices: [
      { city: "Escazú", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "estate"],
    siteLanguages: ["fr", "es", "en", "nl", "de"],
    statedLanguages: ["fr", "es", "en", "nl", "de"],
    summary:
      "Escazú law practice for newcomers and foreign investors covering residency, property purchases, companies and inheritance, with website and service in French, Spanish, English, Dutch and German.",
    sources: [
      "https://www.law-costarica.com/en/law-costa-rica-lawyers-notaries.php",
      "https://www.law-costarica.com/en/index.php",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50683328787",
      email: "fm@law-costarica.com",
      page: "https://www.law-costarica.com/en/law-costa-rica-lawyers-notaries.php",
      read: "2026-12-08",
    },
  },
  {
    id: "lexcounsel",
    name: "LEXCOUNSEL",
    website: "https://lexcounsel.com/",
    offices: [
      { city: "Escazú", region: "central-valley" },
    ],
    practiceAreas: ["corporate", "real-estate", "immigration", "labor", "ip", "estate", "criminal", "litigation"],
    siteLanguages: ["en"],
    statedLanguages: [],
    listedIn: [
      {
        label: "U.K. government list of lawyers (checked December 2026)",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
    ],
    summary:
      "Escazú law firm listing corporate and commercial law, mergers and acquisitions, real estate, immigration, labor, intellectual property, estate planning, criminal law, free trade zone work, and litigation, mediation and arbitration.",
    sources: [
      "https://lexcounsel.com/contact-us/",
      "https://lexcounsel.com/",
    ],
    lastVerified: "2026-12-08",
    contact: {
      phone: "+50622010300",
      email: "info@lexcounsel.com",
      page: "https://lexcounsel.com/contact-us/",
      read: "2026-12-08",
    },
  },
  {
    id: "lexincorp",
    name: "Lexincorp",
    website: "https://lexincorp.com/",
    offices: [
      { city: "San José", region: "central-valley" },
    ],
    practiceAreas: ["corporate", "banking", "tax", "real-estate", "labor", "immigration", "ip", "litigation"],
    siteLanguages: ["es", "en"],
    statedLanguages: [],
    otherCountries: ["Guatemala", "El Salvador", "Honduras", "Nicaragua"],
    listedIn: [
      {
        label: "German Embassy list of lawyers and notaries (July 2026)",
        url: "https://san-jose.diplo.de/cr-de/service/anwaltsliste-2752696",
      },
    ],
    summary:
      "Central American law firm with a San José office in Barrio Los Yoses, listing corporate, banking and finance, tax, real estate, labor, immigration, intellectual property, trade and customs, and litigation.",
    sources: [
      "https://lexincorp.com/contacto/",
      "https://lexincorp.com/nuestras-soluciones/",
      "https://lexincorp.com/",
    ],
    lastVerified: "2026-12-08",
    contact: {
      phone: "+50622833070",
      email: "info@lexincorp.com",
      page: "https://lexincorp.com/contacto/",
      read: "2026-12-08",
    },
  },
  {
    id: "libre-verdad",
    name: "Libre Verdad",
    website: "https://www.libreverdad.com/",
    offices: [
      { city: "Playas del Coco", region: "guanacaste" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "family", "litigation", "notary"],
    siteLanguages: ["en", "es"],
    statedLanguages: ["en", "es"],
    summary:
      "Litigation-focused law office in Playas del Coco that also lists real estate, family, corporate, immigration and notarial services for clients across Guanacaste.",
    sources: [
      "https://www.libreverdad.com/",
      "https://www.libreverdad.com/about-us/",
      "https://www.libreverdad.com/contact/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50686813150",
      whatsapp: "+50686813150",
      email: "info@libreverdad.com",
      page: "https://www.libreverdad.com/contact/",
      read: "2026-12-08",
    },
  },
  {
    id: "melendez-bonilla",
    name: "Meléndez & Bonilla",
    website: "https://www.costaricalawyer.com/",
    offices: [
      { city: "San José", region: "central-valley" },
    ],
    practiceAreas: ["immigration", "corporate", "tax", "family", "estate", "labor", "ip", "notary"],
    siteLanguages: ["en", "es", "fr", "it", "pt"],
    statedLanguages: ["es", "en"],
    summary:
      "San José law office offering immigration and residency, family, labor, company formation and business law, with notary services; site available in several languages.",
    sources: [
      "https://www.costaricalawyer.com/",
      "https://www.costaricalawyer.com/firm.html",
      "https://www.costaricalawyer.com/contact.html",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50622242800",
      whatsapp: "+50660814545",
      email: "lawyer@costaricalawyer.com",
      page: "https://www.costaricalawyer.com/contact.html",
      read: "2026-12-08",
    },
  },
  {
    id: "morera-chahin",
    name: "Morera & Chahín",
    website: "https://morerach.com/",
    offices: [
      { city: "San José", region: "central-valley" },
    ],
    practiceAreas: ["ip", "litigation"],
    siteLanguages: ["en", "es"],
    statedLanguages: [],
    founded: 2016,
    listedIn: [
      {
        label: "U.K. government list of lawyers (checked December 2026)",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
    ],
    summary:
      "San José law firm in Los Yoses, established in 2016, working in intellectual property, including patents, plant varieties and anti-counterfeiting, and in civil and criminal litigation.",
    sources: [
      "https://morerach.com/contact-us",
      "https://morerach.com/about-us",
      "https://morerach.com/",
    ],
    lastVerified: "2026-12-08",
    contact: {
      phone: "+50622241911",
      email: "info@morerach.com",
      page: "https://morerach.com/contact-us",
      read: "2026-12-08",
    },
  },
  {
    id: "nassar-abogados",
    name: "Nassar Abogados",
    website: "https://www.nassarabogados.com/",
    offices: [
      { city: "San Pedro", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "tax", "litigation", "labor", "ip", "banking"],
    siteLanguages: ["en", "es"],
    statedLanguages: [],
    otherCountries: ["Guatemala", "Honduras", "Nicaragua", "El Salvador"],
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
    ],
    summary:
      "Central American business law firm based in San Pedro, San José, listing commercial and corporate, tax, labor, real estate, immigration, intellectual property, banking and dispute resolution practices.",
    sources: [
      "https://www.nassarabogados.com/en/our-offices",
      "https://www.nassarabogados.com/en/our-areas",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50622572929",
      email: "info@nassarabogados.com",
      read: "2026-12-08",
    },
  },
  {
    id: "ncc-abogados",
    name: "NCC Abogados",
    website: "https://nccabogados.com/",
    offices: [
      { city: "Escazú", region: "central-valley" },
      { city: "Jacó", region: "central-pacific" },
      { city: "Tamarindo", region: "guanacaste" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "tax", "family", "litigation", "labor", "ip", "notary"],
    siteLanguages: ["en", "es"],
    statedLanguages: [],
    founded: 1995,
    summary:
      "Law firm with branches in Escazú, Jacó and Tamarindo listing corporate, litigation, arbitration, real estate, immigration, labor, family, tax, intellectual property and notarial practices.",
    sources: [
      "https://nccabogados.com/branches/",
      "https://nccabogados.com/practice-areas/",
      "https://nccabogados.com/about-us/",
      "https://nccabogados.com/contact/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50683050652",
      email: "info@nccabogados.com",
      page: "https://nccabogados.com/contact/",
      read: "2026-12-08",
    },
  },
  {
    id: "niehaus-abogados",
    name: "Niehaus Abogados",
    website: "https://www.niehausabogados.com/",
    offices: [
      { city: "San José", region: "central-valley" },
    ],
    practiceAreas: ["corporate", "banking", "real-estate", "tax", "labor", "immigration", "ip", "litigation"],
    siteLanguages: ["es"],
    statedLanguages: ["es", "en"],
    founded: 1974,
    listedIn: [
      // The German list names Dr. Walter Niehaus, who the site says directs the firm, with an email
      // address at ninclaw.com, an earlier address of the firm that redirects to
      // niehausabogados.com (without www, which does not load; the site is at www).
      {
        label: "German Embassy list of lawyers and notaries (July 2026)",
        url: "https://san-jose.diplo.de/cr-de/service/anwaltsliste-2752696",
      },
    ],
    summary:
      "San José law firm in Barrio Dent, founded in 1974, listing commercial and corporate advice, banking and securities, real estate and project development, tax, labor, immigration, intellectual property, public contracting and dispute resolution.",
    // The site is one page that draws its sections in the browser: their own addresses
    // (/preguntas-frecuentes/, /nuestro-equipo/, /contacto/) open for a visitor but answer 404
    // to a plain request, so only the home page is linked. The office is in an answer under
    // "Preguntas frecuentes" that stays closed until clicked; the languages are under "Nuestro equipo".
    sources: [
      "https://www.niehausabogados.com/",
    ],
    lastVerified: "2026-12-08",
    contact: {
      phone: "+50672822426",
      email: "info@niehausabogados.com",
      read: "2026-12-08",
    },
  },
  {
    id: "oller-abogados",
    name: "Oller Abogados",
    website: "https://ollerabogados.com/",
    offices: [
      { city: "San José", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "tax", "litigation", "labor"],
    siteLanguages: ["en", "es"],
    statedLanguages: [],
    founded: 2000,
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
    ],
    summary:
      "San José firm focused on corporate and public law, listing commercial law, mergers and acquisitions, litigation and arbitration, tax strategy, immigration, public procurement, real estate and labor services.",
    sources: [
      "https://ollerabogados.com/contact/",
      "https://ollerabogados.com/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50622571290",
      whatsapp: "+50622571290",
      email: "info@ollerabogados.com",
      page: "https://ollerabogados.com/contact/",
      read: "2026-12-08",
    },
  },
  {
    id: "p-law-group",
    name: "P Law Group",
    website: "https://plawcr.com/",
    offices: [
      { city: "San José", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "estate"],
    siteLanguages: ["en"],
    statedLanguages: [],
    summary:
      "San José law office in Rohrmoser serving people relocating to Costa Rica, listing real estate transactions, residency and immigration, company law, and wills, estates and probate.",
    sources: [
      "https://plawcr.com/contact-us/",
      "https://plawcr.com/practice-areas/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50622882189",
      page: "https://plawcr.com/contact-us/",
      read: "2026-12-08",
    },
  },
  {
    id: "pacific-coast-law",
    name: "Pacific Coast Law",
    website: "https://pacificcoastlawcostarica.com/",
    offices: [
      { city: "Dominical", region: "south-pacific" },
    ],
    practiceAreas: ["real-estate", "corporate", "family", "estate", "labor", "notary"],
    siteLanguages: ["en"],
    statedLanguages: [],
    summary:
      "Small law firm near Dominical listing real estate transactions, estate planning and probate, corporate, family, labor, condominium, environmental and notary services.",
    sources: [
      "https://pacificcoastlawcostarica.com/",
      "https://pacificcoastlawcostarica.com/our-services/",
      "https://pacificcoastlawcostarica.com/contact-us/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50627870446",
      email: "info@pacificcoastlawcostarica.com",
      page: "https://pacificcoastlawcostarica.com/contact-us/",
      read: "2026-12-08",
    },
  },
  {
    id: "quatro-legal",
    name: "Quatro Legal",
    website: "https://quatro.legal/",
    offices: [
      { city: "Escazú", region: "central-valley" },
      { city: "Atenas", region: "central-valley" },
      { city: "Huacas", region: "guanacaste" },
      { city: "Manuel Antonio", region: "central-pacific" },
      { city: "Jacó", region: "central-pacific" },
      { city: "Playa Chiquita", region: "caribbean" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "family", "estate", "litigation", "labor", "ip"],
    siteLanguages: ["en", "es"],
    statedLanguages: [],
    summary:
      "Multidisciplinary firm headquartered in Escazú with five further offices around Costa Rica, listing real estate, immigration, labor, corporate, intellectual property, estate planning, family law and dispute resolution services.",
    sources: [
      "https://quatro.legal/contact/",
      "https://quatro.legal/services/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50621037294",
      email: "info@quatro.legal",
      page: "https://quatro.legal/contact/",
      read: "2026-12-08",
    },
  },
  {
    id: "reb-abogados",
    name: "RE&B Abogados",
    website: "https://rebabogados.com/",
    offices: [
      { city: "Santa Ana", region: "central-valley" },
      { city: "Curridabat", region: "central-valley" },
      { city: "Jacó", region: "central-pacific" },
      { city: "Atenas", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "tax", "litigation", "criminal", "ip", "notary"],
    siteLanguages: ["es", "en"],
    statedLanguages: [],
    founded: 2006,
    summary:
      "Law firm with offices in Santa Ana, Curridabat, Jacó and Atenas listing corporate, real estate, immigration, tax, intellectual property, criminal, notarial and litigation practices.",
    sources: [
      "https://rebabogados.com/en/contactenos/",
      "https://rebabogados.com/en/servicios/",
      "https://rebabogados.com/en/nosotros/",
    ],
    lastVerified: "2026-12-07",
    // No WhatsApp: the firm publishes one per office (Jacó, Atenas), not a general one.
    contact: {
      phone: "+50622047080",
      email: "info@rebabogados.com",
      page: "https://rebabogados.com/en/contactenos/",
      read: "2026-12-08",
    },
  },
  {
    id: "sap-legal",
    name: "SAP Legal",
    website: "https://www.sap.cr/",
    offices: [
      { city: "San José", region: "central-valley" },
    ],
    practiceAreas: ["family"],
    siteLanguages: ["es", "en"],
    statedLanguages: ["es", "en"],
    summary:
      "San José family-law practice handling divorce including international cases, child custody and visitation, paternity, marital property and prenuptial agreements, with service in Spanish and English.",
    sources: [
      "https://www.sap.cr/",
      "https://www.sap.cr/servicios/",
      "https://www.sap.cr/nosotros/",
      "https://www.sap.cr/contacto/",
    ],
    lastVerified: "2026-12-07",
    // The WhatsApp line is the one the firm labels for English.
    contact: {
      whatsapp: "+50688217744",
      email: "info@sap.cr",
      page: "https://www.sap.cr/contacto/",
      read: "2026-12-08",
    },
  },
  {
    id: "sbs-abogados",
    name: "SBS Abogados",
    website: "https://www.sbs.cr/",
    offices: [
      { city: "La Unión", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "corporate", "labor"],
    siteLanguages: ["fr", "es", "en"],
    statedLanguages: [],
    listedIn: [
      {
        label: "French Embassy list of lawyers (December 2025)",
        url: "https://cr.diplomatie.gouv.fr/fr/presence-francaise/liste-des-avocatsnotaires-et-medecins-connus-de-lambassade",
      },
    ],
    summary:
      "Law and notary firm in La Unión, Cartago, with a website in French, Spanish and English, listing foreign investment and real estate, corporate law, labor law, and competition and telecommunications regulation.",
    sources: [
      "https://www.sbs.cr/en/contact",
      "https://www.sbs.cr/en/",
      "https://www.sbs.cr/fr/domaines-dexpertises",
    ],
    lastVerified: "2026-12-08",
    contact: {
      phone: "+50640003322",
      email: "info@sbs.cr",
      page: "https://www.sbs.cr/en/contact",
      read: "2026-12-08",
    },
  },
  {
    id: "sfera-global",
    name: "Sfera Global",
    website: "https://sferaglobal.io/",
    offices: [
      { city: "Escazú", region: "central-valley" },
      { city: "Playas del Coco", region: "guanacaste" },
      { city: "Flamingo", region: "guanacaste" },
      { city: "Nosara", region: "guanacaste" },
      { city: "Tamarindo", region: "guanacaste" },
      { city: "Dominical", region: "south-pacific" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "tax", "family", "estate", "litigation", "labor", "ip", "banking"],
    siteLanguages: ["en", "es"],
    statedLanguages: [],
    otherCountries: [
      "Spain",
      "Guatemala",
      "El Salvador",
      "Ecuador",
      "Portugal",
      "Argentina",
      "Nicaragua",
      "Honduras",
    ],
    summary:
      "Law and accounting firm with six Costa Rican offices, from Escazú to Guanacaste and Dominical, listing corporate, real estate, tax, labor, immigration, family, intellectual property, banking and litigation services.",
    sources: [
      "https://sferaglobal.io/offices/",
      "https://sferaglobal.io/services/",
      "https://sferaglobal.io/contact-us/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      email: "infoes@sferaglobal.io",
      page: "https://sferaglobal.io/contact-us/",
      read: "2026-12-08",
    },
  },
  {
    id: "simple-legal-consulting",
    name: "Simple Legal Consulting",
    website: "https://www.simple-legal.consulting/",
    offices: [
      { city: "Santa Ana", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "family", "estate", "litigation"],
    siteLanguages: ["en"],
    statedLanguages: [],
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
      {
        label: "U.K. government list of lawyers (checked December 2026)",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
    ],
    summary:
      "Small private-client law firm in Lindora, Santa Ana, covering residency and visas, property purchases, company formation, estate and succession planning, family law and dispute resolution.",
    sources: [
      "https://www.simple-legal.consulting/offices",
      "https://www.simple-legal.consulting/",
      "https://www.simple-legal.consulting/contact",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50661826836",
      email: "hd@simple-legal.consulting",
      page: "https://www.simple-legal.consulting/contact",
      read: "2026-12-08",
    },
  },
  {
    id: "soley-saborio-abogados",
    name: "Soley Saborio Abogados",
    website: "https://www.soley-saborio.com/",
    offices: [
      { city: "Escazú", region: "central-valley" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "tax", "labor", "ip"],
    siteLanguages: ["en"],
    statedLanguages: [],
    founded: 1987,
    summary:
      "Costa Rican corporate law firm in Escazú, listing corporate and commercial law, free trade zones, intellectual property and data protection, real estate, labor, tax, immigration and administrative law.",
    sources: [
      "https://www.soley-saborio.com/Contact",
      "https://www.soley-saborio.com/Services",
      "https://www.soley-saborio.com/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50640002729",
      email: "info@soley-saborio.com",
      page: "https://www.soley-saborio.com/Contact",
      read: "2026-12-08",
    },
  },
  {
    id: "tactic",
    name: "Tactic",
    website: "https://tactic.legal/",
    offices: [
      { city: "San José", region: "central-valley" },
      { city: "Herradura", region: "central-pacific" },
      { city: "Nosara", region: "guanacaste" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "tax", "estate", "litigation", "labor", "ip", "banking"],
    siteLanguages: ["es", "en"],
    statedLanguages: [],
    otherCountries: ["Guatemala", "El Salvador", "Honduras", "Spain"],
    listedIn: [
      {
        label: "U.S. Embassy list of attorneys (2026)",
        url: "https://cr.usembassy.gov/services/legal-assistance/",
      },
    ],
    summary:
      "Regional law firm with Costa Rican offices in San José, Herradura and Nosara, listing corporate, banking, tax, real estate, labor, litigation and arbitration, intellectual property, immigration and estate planning.",
    sources: [
      "https://tactic.legal/en/contact/",
      "https://tactic.legal/en/services/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50640524676",
      email: "contact@tactic.legal",
      page: "https://tactic.legal/en/contact/",
      read: "2026-12-08",
    },
  },
  {
    id: "uvita-law-firm",
    name: "Uvita Law Firm",
    website: "https://uvitalawfirm.com/",
    offices: [
      { city: "Uvita", region: "south-pacific" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "estate", "ip", "notary"],
    siteLanguages: ["en"],
    statedLanguages: ["en", "es"],
    summary:
      "Law firm in Uvita, Osa, listing real estate, residency, corporate, probate and wills, intellectual property and notarial services.",
    sources: [
      "https://uvitalawfirm.com/contact/",
      "https://uvitalawfirm.com/services/",
      "https://uvitalawfirm.com/about-us/",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50627438416",
      whatsapp: "+50684347459",
      email: "info@uvitalawfirm.com",
      page: "https://uvitalawfirm.com/contact/",
      read: "2026-12-08",
    },
  },
  {
    id: "venture-legal",
    name: "Venture Legal",
    website: "https://venturelegalcr.com/",
    offices: [
      { city: "Escazú", region: "central-valley" },
      { city: "Puerto Viejo", region: "caribbean" },
    ],
    practiceAreas: ["corporate", "real-estate", "banking", "labor", "immigration", "ip", "criminal", "notary", "litigation"],
    siteLanguages: ["en"],
    statedLanguages: ["es", "en", "de"],
    listedIn: [
      {
        label: "U.K. government list of lawyers (checked December 2026)",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
    ],
    summary:
      "Law firm with an office in San Rafael de Escazú and a by-appointment office in Puerto Viejo, listing corporate, real estate development, banking, labor, immigration, intellectual property, criminal law, notary services and business litigation.",
    sources: [
      "https://venturelegalcr.com/",
      "https://venturelegalcr.com/ignaciogarcia/",
    ],
    lastVerified: "2026-12-08",
    contact: {
      phone: "+50625880860",
      whatsapp: "+50672263345",
      email: "info@venturelegalcr.com",
      read: "2026-12-08",
    },
  },
  {
    id: "z-selva-y-asociados",
    name: "Z Selva y Asociados",
    website: "https://www.zselvayasociados.com/",
    offices: [
      { city: "Quepos", region: "central-pacific" },
    ],
    practiceAreas: ["tax", "estate", "criminal", "banking", "notary"],
    siteLanguages: ["es", "en"],
    statedLanguages: [],
    summary:
      "Law and notary office in Quepos listing notarial, criminal, succession, tax and banking law, alongside real estate brokerage and financial advice.",
    sources: [
      "https://www.zselvayasociados.com/",
      "https://en.zselvayasociados.com/areas-de-practicas",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50627770049",
      email: "zuleykaselva@gmail.com",
      read: "2026-12-08",
    },
  },
  {
    id: "zurcher-odio-raven",
    name: "Zurcher Odio & Raven",
    website: "https://www.zurcherodioraven.com/en-us/",
    offices: [
      { city: "Escazú", region: "central-valley" },
      { city: "Tamarindo", region: "guanacaste" },
    ],
    practiceAreas: ["real-estate", "immigration", "corporate", "tax", "litigation", "criminal", "ip", "banking"],
    siteLanguages: ["en", "es"],
    statedLanguages: [],
    listedIn: [
      {
        label: "U.K. government list of lawyers (checked December 2026)",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
      {
        label: "German Embassy list of lawyers and notaries (July 2026)",
        url: "https://san-jose.diplo.de/cr-de/service/anwaltsliste-2752696",
      },
    ],
    summary:
      "Costa Rican law firm with offices in Escazú and Tamarindo, listing real estate development, corporate, banking and finance, taxation, litigation, intellectual property and immigration practices.",
    sources: [
      "https://www.zurcherodioraven.com/en-us/contact-us",
      "https://www.zurcherodioraven.com/en-us/practice-areas",
    ],
    lastVerified: "2026-12-07",
    contact: {
      phone: "+50622013800",
      email: "info@zurcherodioraven.com",
      page: "https://www.zurcherodioraven.com/en-us/contact-us",
      read: "2026-12-08",
    },
  },
];
