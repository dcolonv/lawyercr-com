/**
 * Taxes, registry fee and stamps charged when a deed transfers real estate in
 * Costa Rica. Each rate was read in the consolidated text of its statute on
 * SINALEVI (the State's legal database) on TRANSFER_CHARGES.checkedOn.
 *
 * Not included, because we could not confirm them at a primary source: any
 * fiscal stamp (the Código Fiscal articles behind it were repealed by Ley
 * 10586 in December 2024) and the 6% discount Ley 4564 art. 3 allows on
 * taxes and stamps paid on presenting the deed.
 *
 * Pure functions: no React, no clock, no network.
 */
const sinalevi = (norm: number, version: number) =>
  `https://sinalevi.go.cr/ResultadosNormativa/Informacion?param1=${norm}&param2=${version}&param3=1`;

export const TRANSFER_CHARGES = {
  checkedOn: "2026-12-07",
  transferTax: {
    rate: 0.015,
    label: "Transfer tax",
    basis: "1.5% of the value",
    law: "Ley del Impuesto sobre Traspasos de Bienes Inmuebles, art. 8",
    url: sinalevi(13266, 89981),
  },
  registry: {
    perThousand: 5,
    label: "National Registry fee",
    basis: "₡5 per ₡1,000 or part of it",
    law: "Ley de Aranceles del Registro Público (Ley 4564), art. 2(b)",
    url: sinalevi(31339, 33059),
  },
  municipalStamp: {
    perThousand: 2,
    label: "Municipal stamp",
    basis: "₡2 per ₡1,000",
    law: "Código Municipal (Ley 7794), art. 93",
    url: sinalevi(40197, 152716),
  },
  agrarianStamp: {
    perThousand: 1.5,
    label: "Agrarian stamp",
    basis: "₡1.50 per ₡1,000 or part of it",
    law: "Ley 5792, art. 14(e)",
    url: sinalevi(2206, 152562),
  },
  barStamp: {
    label: "Bar association stamp",
    basis: "A fixed amount by band of value",
    law: "Decreto Ejecutivo N.º 41457-JP, art. 108",
    url: sinalevi(88156, 145178),
    /** Up to and including `upTo`, the stamp is `amount`. From ₡500 million it is the last amount. */
    bands: [
      { upTo: 250_000, amount: 0 },
      { upTo: 1_000_000, amount: 1_100 },
      { upTo: 5_000_000, amount: 2_200 },
      { upTo: 25_000_000, amount: 5_500 },
      { upTo: 50_000_000, amount: 11_000 },
      { upTo: 100_000_000, amount: 16_500 },
      { upTo: 499_999_999.99, amount: 27_500 },
      { upTo: Number.POSITIVE_INFINITY, amount: 55_000 },
    ],
  },
  archiveStamp: {
    label: "National Archive stamp",
    basis: "₡20 on a deed worth ₡100,000 or more",
    law: "Ley 43 of 1934, art. 6",
    url: sinalevi(37194, 39214),
    threshold: 100_000,
    amount: 20,
    amountBelow: 10,
  },
} as const;

export type ChargeRow = {
  id: "transferTax" | "registry" | "municipalStamp" | "agrarianStamp" | "barStamp" | "archiveStamp";
  label: string;
  basis: string;
  law: string;
  url: string;
  amount: number;
};

export type TransferChargesResult = {
  value: number;
  rows: ChargeRow[];
  total: number;
  /** total / value, as a fraction. */
  shareOfValue: number;
};

const round2 = (n: number) => Math.round(n * 100) / 100;
/** "Per thousand colones or part of a thousand": a started thousand counts as a whole one. */
const thousands = (value: number) => Math.ceil(round2(value) / 1000);

/**
 * The bar association stamp for a deed of this value. The decree's bands for
 * ₡50 to ₡100 million and ₡100 to ₡500 million both name ₡100 million; we
 * follow the pattern of the lower bands, where the top of a band belongs to it.
 */
export function barStamp(value: number): number {
  const band = TRANSFER_CHARGES.barStamp.bands.find((b) => value <= b.upTo);
  return band ? band.amount : 55_000;
}

/**
 * The statutory charges on a deed that transfers real estate of the given
 * value in colones. The law taxes the higher of the price and the value on
 * record, so pass the higher one.
 * Throws a RangeError when the value is not a positive number.
 */
export function transferCharges(value: number): TransferChargesResult {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError("The value must be a number greater than zero.");
  }
  const c = TRANSFER_CHARGES;
  const pick = <K extends ChargeRow["id"]>(id: K, amount: number): ChargeRow => ({
    id,
    label: c[id].label,
    basis: c[id].basis,
    law: c[id].law,
    url: c[id].url,
    amount: round2(amount),
  });
  const rows: ChargeRow[] = [
    pick("transferTax", value * c.transferTax.rate),
    pick("registry", thousands(value) * c.registry.perThousand),
    pick("municipalStamp", (value / 1000) * c.municipalStamp.perThousand),
    pick("agrarianStamp", thousands(value) * c.agrarianStamp.perThousand),
    pick("barStamp", barStamp(value)),
    pick(
      "archiveStamp",
      value >= c.archiveStamp.threshold ? c.archiveStamp.amount : c.archiveStamp.amountBelow,
    ),
  ];
  const total = round2(rows.reduce((sum, row) => sum + row.amount, 0));
  return { value, rows, total, shareOfValue: total / value };
}
