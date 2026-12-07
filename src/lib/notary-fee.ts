/**
 * Minimum notary fee under Costa Rica’s fee schedule for lawyers and notaries.
 *
 * Source: Decreto Ejecutivo N.º 41457-JP, "Arancel de Honorarios por Servicios
 * Profesionales de Abogacía y Notariado", articles 74 to 76, as published by
 * the Colegio de Abogados y Abogadas de Costa Rica. See NOTARY_TARIFF.sourceUrl.
 *
 * Pure functions: no React, no clock, no network.
 */

export const NOTARY_TARIFF = {
  decree: "Decreto Ejecutivo N.º 41457-JP",
  decreeTitle: "Arancel de Honorarios por Servicios Profesionales de Abogacía y Notariado",
  /** The decree as first published, on the bar association’s site. Articles 74 to 76 are unchanged since. */
  sourceUrl: "https://www.abogados.or.cr/normativaCAB/arancel2019.pdf",
  /** The consolidated text in force, on SINALEVI, the State’s legal database. */
  consolidatedUrl:
    "https://sinalevi.go.cr/ResultadosNormativa/Informacion?param1=88156&param2=145178&param3=1",
  /** Date the figures below were read at the source. */
  checkedOn: "2026-12-07",
  /** Art. 74: no notarial act with a value is charged less than this. */
  minimumFee: 60_500,
  /** Art. 74: marginal brackets. `upTo` is the top of the bracket in colones. */
  brackets: [
    { upTo: 11_000_000, rate: 0.02 },
    { upTo: 16_500_000, rate: 0.015 },
    { upTo: 33_000_000, rate: 0.0125 },
    { upTo: Number.POSITIVE_INFINITY, rate: 0.01 },
  ],
  /** Value added tax on professional services. */
  vatRate: 0.13,
} as const;

export const MAX_VALUE = 1_000_000_000_000;

export type ActKind = "general" | "half" | "quarter";

export const ACT_KINDS: Record<
  ActKind,
  { factor: number; article: string; label: string; examples: string }
> = {
  general: {
    factor: 1,
    article: "art. 74",
    label: "Sale, mortgage or other contract with a value (general tariff)",
    examples: "A property sale, a mortgage, a donation or any other act or contract the notary authorizes, charged on its value.",
  },
  half: {
    factor: 0.5,
    article: "art. 75",
    label: "Acts charged at half the tariff",
    examples:
      "Cancelling a mortgage, a mortgage in favor of the seller for all or part of the price, a purchase option, substituting the debtor, extending a deadline to exercise rights, and the other acts listed in article 75.",
  },
  quarter: {
    factor: 0.25,
    article: "art. 76",
    label: "Acts charged at a quarter of the tariff",
    examples: "Correcting the registered characteristics of a property, or segregating lots in the owner’s own name. The floor applies per property.",
  },
};

export type FeeRow = {
  /** Bottom and top of the bracket, in colones. `to` is null for the open top bracket. */
  from: number;
  to: number | null;
  /** How much of the value falls in this bracket. */
  portion: number;
  rate: number;
  fee: number;
};

export type FeeResult = {
  value: number;
  act: ActKind;
  rows: FeeRow[];
  /** Sum of the brackets at the general tariff. */
  scaleFee: number;
  /** scaleFee times the act’s factor (1, 0.5 or 0.25), before the floor. */
  adjustedFee: number;
  minimumApplied: boolean;
  /** The minimum fee the decree sets for this act, before VAT. */
  fee: number;
  vat: number;
  total: number;
  /** fee / value, as a fraction. */
  shareOfValue: number;
};

const round2 = (n: number) => Math.round(n * 100) / 100;

export function isValidValue(value: number): boolean {
  return Number.isFinite(value) && value > 0 && value <= MAX_VALUE;
}

/**
 * The minimum notary fee for an act of the given value in colones.
 * Throws a RangeError when the value is not a positive number within range.
 */
export function notaryFee(value: number, act: ActKind = "general"): FeeResult {
  if (!isValidValue(value)) {
    throw new RangeError("The value must be a number greater than zero.");
  }
  const rows: FeeRow[] = [];
  let from = 0;
  for (const bracket of NOTARY_TARIFF.brackets) {
    if (value <= from) break;
    const top = Math.min(value, bracket.upTo);
    const portion = top - from;
    rows.push({
      from,
      to: Number.isFinite(bracket.upTo) ? bracket.upTo : null,
      portion,
      rate: bracket.rate,
      fee: round2(portion * bracket.rate),
    });
    from = bracket.upTo;
  }
  const scaleFee = round2(rows.reduce((sum, row) => sum + row.fee, 0));
  const adjustedFee = round2(scaleFee * ACT_KINDS[act].factor);
  const minimumApplied = adjustedFee < NOTARY_TARIFF.minimumFee;
  const fee = minimumApplied ? NOTARY_TARIFF.minimumFee : adjustedFee;
  const vat = round2(fee * NOTARY_TARIFF.vatRate);
  return {
    value,
    act,
    rows,
    scaleFee,
    adjustedFee,
    minimumApplied,
    fee,
    vat,
    total: round2(fee + vat),
    shareOfValue: fee / value,
  };
}

/**
 * Reads a number typed by a person: "100,000,000", "₡ 2 500 000", "250000.50".
 * Returns null for anything that is not a plain positive number.
 */
export function parseAmount(text: string): number | null {
  const cleaned = text.replace(/[\s,₡$']/g, "").replace(/^US/i, "");
  if (!/^\d+(\.\d+)?$/.test(cleaned)) return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

export type Currency = "CRC" | "USD";

export type CalculatorInput = {
  value: string;
  currency: Currency;
  /** Colones per US dollar; only used when currency is USD. */
  rate: string;
  act: ActKind;
  vat: boolean;
};

export const DEFAULT_INPUT: CalculatorInput = {
  value: "100000000",
  currency: "CRC",
  rate: "",
  act: "general",
  vat: true,
};

export type CalculatorOutcome =
  | { ok: true; result: FeeResult; valueInColones: number; rate: number | null }
  | { ok: false; field: "value" | "rate"; message: string };

export const MESSAGES = {
  value: "Enter the value of the transaction as a number greater than zero.",
  tooLarge: "That value is larger than this calculator handles. Enter a value up to one trillion colones.",
  rate: "Enter today’s exchange rate in colones per dollar. The Central Bank publishes it.",
} as const;

/** Validates the form’s text inputs and runs the calculation. */
export function calculate(input: CalculatorInput): CalculatorOutcome {
  const amount = parseAmount(input.value);
  if (amount === null || amount <= 0) {
    return { ok: false, field: "value", message: MESSAGES.value };
  }
  let rate: number | null = null;
  let valueInColones = amount;
  if (input.currency === "USD") {
    rate = parseAmount(input.rate);
    if (rate === null || rate <= 0) {
      return { ok: false, field: "rate", message: MESSAGES.rate };
    }
    valueInColones = amount * rate;
  }
  if (valueInColones > MAX_VALUE) {
    return { ok: false, field: "value", message: MESSAGES.tooLarge };
  }
  return { ok: true, result: notaryFee(valueInColones, input.act), valueInColones, rate };
}

/** Reads calculator state from a query string, ignoring anything unrecognized. */
export function inputFromParams(params: URLSearchParams | Record<string, string | undefined>): CalculatorInput {
  const get = (key: string) =>
    params instanceof URLSearchParams ? (params.get(key) ?? undefined) : params[key];
  const act = get("act");
  const currency = get("currency");
  return {
    value: get("value") ?? DEFAULT_INPUT.value,
    currency: currency === "USD" ? "USD" : "CRC",
    rate: get("rate") ?? "",
    act: act === "half" || act === "quarter" ? act : "general",
    vat: get("vat") !== "0",
  };
}

/** The query string for a calculator state; empty for the default state. */
export function paramsFromInput(input: CalculatorInput): string {
  const params = new URLSearchParams();
  if (input.value !== DEFAULT_INPUT.value) params.set("value", input.value);
  if (input.currency === "USD") {
    params.set("currency", "USD");
    if (input.rate) params.set("rate", input.rate);
  }
  if (input.act !== "general") params.set("act", input.act);
  if (!input.vat) params.set("vat", "0");
  return params.toString();
}
