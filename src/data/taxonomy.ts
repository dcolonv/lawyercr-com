/**
 * The fixed lists the directory is organized by. Ids appear in URLs
 * (/lawyers/real-estate, /lawyers/guanacaste) and in firms.ts, so do not
 * rename one without adding a redirect.
 */

export const practiceAreas = [
  {
    id: "real-estate",
    label: "Real estate and property",
    short: "Real estate",
    listTitle: "Real estate lawyers in Costa Rica",
    need: "buying or selling property",
  },
  {
    id: "immigration",
    label: "Immigration and residency",
    short: "Immigration",
    listTitle: "Immigration lawyers in Costa Rica",
    need: "residency or immigration",
  },
  {
    id: "corporate",
    label: "Companies and business",
    short: "Companies",
    listTitle: "Corporate lawyers in Costa Rica",
    need: "a company or business",
  },
  {
    id: "tax",
    label: "Tax",
    short: "Tax",
    listTitle: "Tax lawyers in Costa Rica",
    need: "a tax matter",
  },
  {
    id: "family",
    label: "Family",
    short: "Family",
    listTitle: "Family lawyers in Costa Rica",
    need: "a family matter",
  },
  {
    id: "estate",
    label: "Wills and estates",
    short: "Wills and estates",
    listTitle: "Estate and probate lawyers in Costa Rica",
    need: "a will or an inheritance",
  },
  {
    id: "litigation",
    label: "Disputes and litigation",
    short: "Disputes",
    listTitle: "Litigation lawyers in Costa Rica",
    need: "a dispute or lawsuit",
  },
  {
    id: "criminal",
    label: "Criminal defense",
    short: "Criminal defense",
    listTitle: "Criminal defense lawyers in Costa Rica",
    need: "a criminal case",
  },
  {
    id: "labor",
    label: "Employment",
    short: "Employment",
    listTitle: "Employment lawyers in Costa Rica",
    need: "an employment matter",
  },
  {
    id: "ip",
    label: "Intellectual property",
    short: "Intellectual property",
    listTitle: "Intellectual property lawyers in Costa Rica",
    need: "a trademark or other intellectual property",
  },
  {
    id: "banking",
    label: "Banking and finance",
    short: "Banking and finance",
    listTitle: "Banking and finance lawyers in Costa Rica",
    need: "banking or finance",
  },
  {
    id: "notary",
    label: "Notary services",
    short: "Notary services",
    listTitle: "Law firms with notary services in Costa Rica",
    need: "a notarized document",
  },
] as const;

export type PracticeAreaId = (typeof practiceAreas)[number]["id"];

export const regions = [
  {
    id: "central-valley",
    label: "San José and the Central Valley",
    short: "Central Valley",
    listTitle: "Lawyers in San José and the Central Valley",
    places: "San José, Escazú, Santa Ana, Heredia, Alajuela, Cartago, Atenas and Grecia",
  },
  {
    id: "guanacaste",
    label: "Guanacaste",
    short: "Guanacaste",
    listTitle: "Lawyers in Guanacaste",
    places: "Liberia, Tamarindo, Flamingo, Playas del Coco, Nosara and Sámara",
  },
  {
    id: "central-pacific",
    label: "Central Pacific",
    short: "Central Pacific",
    listTitle: "Lawyers on the Central Pacific coast",
    places: "Jacó, Herradura, Quepos, Manuel Antonio and Santa Teresa",
  },
  {
    id: "south-pacific",
    label: "South Pacific",
    short: "South Pacific",
    listTitle: "Lawyers on the South Pacific coast",
    places: "Dominical, Uvita, Ojochal and the Osa Peninsula",
  },
  {
    id: "caribbean",
    label: "Caribbean coast",
    short: "Caribbean",
    listTitle: "Lawyers on the Caribbean coast",
    places: "Limón, Cahuita and Puerto Viejo",
  },
  {
    id: "northern",
    label: "Northern zone",
    short: "Northern zone",
    listTitle: "Lawyers in the Northern zone",
    places: "La Fortuna, San Carlos and Monteverde",
  },
] as const;

export type RegionId = (typeof regions)[number]["id"];

/** ISO 639-1 code to English name, for every language a listing may carry. */
export const languageNames: Record<string, string> = {
  en: "English",
  es: "Spanish",
  de: "German",
  fr: "French",
  it: "Italian",
  pt: "Portuguese",
  nl: "Dutch",
  ru: "Russian",
  zh: "Chinese",
  ja: "Japanese",
  ko: "Korean",
  he: "Hebrew",
  ar: "Arabic",
  pl: "Polish",
  sv: "Swedish",
};

export const practiceAreaById = new Map<string, (typeof practiceAreas)[number]>(
  practiceAreas.map((p) => [p.id, p]),
);
export const regionById = new Map<string, (typeof regions)[number]>(
  regions.map((r) => [r.id, r]),
);

export function isPracticeAreaId(value: string): value is PracticeAreaId {
  return practiceAreaById.has(value);
}
export function isRegionId(value: string): value is RegionId {
  return regionById.has(value);
}
