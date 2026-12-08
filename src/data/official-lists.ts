/**
 * Lists of lawyers in Costa Rica published by embassies, and what each
 * embassy says about its list. Read at the addresses below on `checkedOn`.
 * No lawyer’s name is copied from any list: we link to the list itself.
 */
export const officialListsCheckedOn = "2026-12-08";

export type OfficialList = {
  country: string;
  publisher: string;
  /** What exists: a list, a search tool, or nothing public. */
  status: "list" | "tool" | "on-request" | "none";
  /** One or two sentences on what it is, its format and its date. */
  what: string;
  /** What the publisher says about relying on it, in our words. */
  caveat?: string;
  links: { label: string; url: string }[];
};

export const officialLists: OfficialList[] = [
  {
    country: "United States",
    publisher: "U.S. Embassy in San José, Consular Section",
    status: "list",
    what: "A 15-page PDF in English, marked “Last updated 2026”, with 32 entries. Each entry gives languages, areas of practice and the part of the country covered. Every entry lists Spanish and English.",
    caveat:
      "The Embassy says inclusion is in no way an endorsement, that the details are supplied by the lawyers themselves, and that repeated, well-founded complaints can get a lawyer removed. It advises asking for a written fee estimate before hiring.",
    links: [
      { label: "Legal assistance page", url: "https://cr.usembassy.gov/services/legal-assistance/" },
      {
        label: "List of attorneys, 2026 (PDF)",
        url: "https://cr.usembassy.gov/wp-content/uploads/sites/129/2026/10/Lawyers-2026.pdf",
      },
    ],
  },
  {
    country: "United Kingdom",
    publisher: "Foreign, Commonwealth & Development Office",
    status: "tool",
    what: "A search tool, not a document. Choose Costa Rica, then filter by the kind of legal help you need. With every kind chosen it returned 23 entries on the day we checked. It shows no date of last update.",
    caveat:
      "The FCDO says the lists are not recommendations and accepts no liability for loss suffered through using the providers.",
    links: [
      {
        label: "Find a lawyer abroad",
        url: "https://find-a-professional-service-abroad.service.csd.fcdo.gov.uk/find/lawyers",
      },
    ],
  },
  {
    country: "Germany",
    publisher: "German Embassy in San José",
    status: "list",
    what: "A web page in German dated 15 July 2026, listing 11 lawyers and notaries with their fields and correspondence languages. Most work in German, Spanish and English.",
    caveat:
      "The Embassy says the information is non-binding, that fields and languages are reported by the lawyers themselves, that the list does not claim to be complete, and that the client bears all costs.",
    links: [
      {
        label: "Liste von Anwälten und Notaren",
        url: "https://san-jose.diplo.de/cr-de/service/anwaltsliste-2752696",
      },
    ],
  },
  {
    country: "France",
    publisher: "French Embassy in Costa Rica",
    status: "list",
    what: "A one-page PDF in French of 12 lawyers known to the embassy, linked from a page published on 16 December 2025. The document says most of them speak French.",
    caveat:
      "The Embassy says the lists are for information only and do not make it responsible for the quality of the service or the fees.",
    links: [
      {
        label: "Avocats, notaires et médecins connus de l’ambassade",
        url: "https://cr.diplomatie.gouv.fr/fr/presence-francaise/liste-des-avocatsnotaires-et-medecins-connus-de-lambassade",
      },
    ],
  },
  {
    country: "Italy",
    publisher: "Italian Embassy in San José",
    status: "list",
    what: "A web page in Italian with four reference lawyers and no date. To be included a lawyer must know Italian, be licensed and enrolled in Costa Rica, and know Italian law or have ties to Italian firms.",
    caveat:
      "The Embassy says it does not answer for the lawyers’ service or fees and that inclusion is not a recommendation.",
    links: [
      {
        label: "Lista dei legali di riferimento",
        url: "https://ambsanjose.esteri.it/it/servizi-consolari-e-visti/servizi-per-il-cittadino-italiano/lista-dei-legali-di-riferimento/",
      },
    ],
  },
  {
    country: "Spain",
    publisher: "Spanish Embassy in San José",
    status: "on-request",
    what: "We found no list on the embassy’s website. Its page for detained Spaniards says the consular officer hands over a list of private lawyers practicing in the country, for information only.",
    links: [
      {
        label: "Consular help for detainees",
        url: "https://www.exteriores.gob.es/Embajadas/sanjosedecostarica/es/ServiciosConsulares/Paginas/index.aspx?scca=Emergencia+Consular&scco=Costa+Rica&scd=252&scs=Detenidos",
      },
    ],
  },
  {
    country: "Switzerland",
    publisher: "Swiss Embassy in Costa Rica",
    status: "on-request",
    what: "The embassy says it is in contact with several trusted lawyers but publishes no names. Contact it directly. The page is dated 28 September 2026.",
    links: [
      {
        label: "Abogado de confianza",
        url: "https://www.schweiz-costarica.eda.admin.ch/es/abogado-de-confianza",
      },
    ],
  },
  {
    country: "Canada",
    publisher: "Embassy of Canada to Costa Rica",
    status: "none",
    what: "We found no list. The embassy’s services page says consular officials do not give legal advice. Canada’s travel advice for Costa Rica tells property buyers to seek legal advice in both countries and to avoid hiring a lawyer recommended by the seller.",
    links: [
      { label: "Travel advice for Costa Rica", url: "https://travel.gc.ca/destinations/costa-rica" },
    ],
  },
  {
    country: "Netherlands",
    publisher: "Government of the Netherlands",
    status: "none",
    what: "We found no list. The government’s page for Dutch citizens arrested abroad tells them to find a local lawyer themselves.",
    links: [
      {
        label: "Arrested abroad",
        url: "https://www.netherlandsworldwide.nl/arrested-abroad/i-am-dutch-and-arrested-abroad",
      },
    ],
  },
  {
    country: "Australia",
    publisher: "Australian Embassy in Mexico",
    status: "none",
    what: "Australia has no embassy in Costa Rica. Its embassy in Mexico is accredited to Costa Rica. We found no list of lawyers on its site.",
    links: [{ label: "Australian Embassy, Mexico", url: "https://mexico.embassy.gov.au/mcty/home.html" }],
  },
];
