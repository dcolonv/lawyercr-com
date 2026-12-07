import { describe, expect, it } from "vitest";
import {
  calculate,
  DEFAULT_INPUT,
  inputFromParams,
  MESSAGES,
  NOTARY_TARIFF,
  notaryFee,
  paramsFromInput,
  parseAmount,
} from "./notary-fee";

describe("notaryFee: worked examples from docs/SPEC.md section 3.2", () => {
  it.each([
    [2_000_000, 60_500],
    [11_000_000, 220_000],
    [16_500_000, 302_500],
    [33_000_000, 508_750],
    [100_000_000, 1_178_750],
    [250_000_000, 2_678_750],
  ])("general tariff on ₡%i is ₡%i", (value, expected) => {
    expect(notaryFee(value).fee).toBe(expected);
  });

  it("half tariff on ₡100,000,000 is ₡589,375", () => {
    expect(notaryFee(100_000_000, "half").fee).toBe(589_375);
  });

  it("quarter tariff on ₡100,000,000 is ₡294,687.50", () => {
    expect(notaryFee(100_000_000, "quarter").fee).toBe(294_687.5);
  });

  it("half tariff on ₡4,000,000 falls back to the floor", () => {
    const result = notaryFee(4_000_000, "half");
    expect(result.scaleFee).toBe(80_000);
    expect(result.adjustedFee).toBe(40_000);
    expect(result.minimumApplied).toBe(true);
    expect(result.fee).toBe(60_500);
  });
});

describe("notaryFee: brackets and edges", () => {
  it("applies the floor below ₡3,025,000 and not at it", () => {
    expect(notaryFee(3_024_999).minimumApplied).toBe(true);
    expect(notaryFee(3_025_000).minimumApplied).toBe(false);
    expect(notaryFee(3_025_000).fee).toBe(60_500);
  });

  it("charges the floor on the smallest values", () => {
    expect(notaryFee(1).fee).toBe(NOTARY_TARIFF.minimumFee);
    expect(notaryFee(0.5).fee).toBe(NOTARY_TARIFF.minimumFee);
  });

  it("splits a value across every bracket it reaches", () => {
    const { rows } = notaryFee(100_000_000);
    expect(rows.map((r) => r.portion)).toEqual([11_000_000, 5_500_000, 16_500_000, 67_000_000]);
    expect(rows.map((r) => r.fee)).toEqual([220_000, 82_500, 206_250, 670_000]);
    expect(rows.at(-1)?.to).toBeNull();
  });

  it("stops at the bracket the value ends in", () => {
    expect(notaryFee(11_000_000).rows).toHaveLength(1);
    expect(notaryFee(11_000_001).rows).toHaveLength(2);
    expect(notaryFee(16_500_000).rows).toHaveLength(2);
    expect(notaryFee(33_000_000).rows).toHaveLength(3);
  });

  it("is one percent of the excess above ₡33,000,000", () => {
    expect(notaryFee(33_000_100).fee).toBe(508_751);
  });

  it("adds 13% VAT as its own line", () => {
    const result = notaryFee(100_000_000);
    expect(result.vat).toBe(153_237.5);
    expect(result.total).toBe(1_331_987.5);
  });

  it("reports the fee as a share of the value", () => {
    expect(notaryFee(100_000_000).shareOfValue).toBeCloseTo(0.0117875, 10);
  });

  it("handles very large values without losing precision", () => {
    expect(notaryFee(1_000_000_000_000).fee).toBe(508_750 + (1_000_000_000_000 - 33_000_000) * 0.01);
  });

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY, 1_000_000_000_001])(
    "rejects %s",
    (value) => {
      expect(() => notaryFee(value)).toThrow(RangeError);
    },
  );
});

describe("parseAmount", () => {
  it.each([
    ["100000000", 100_000_000],
    ["100,000,000", 100_000_000],
    ["₡ 2 500 000", 2_500_000],
    ["$250,000.50", 250_000.5],
    ["US$1,000", 1000],
  ])("reads %s", (text, expected) => {
    expect(parseAmount(text)).toBe(expected);
  });

  it.each(["", "abc", "12abc", "-5", "1e9", "1.2.3", "."])("rejects %j", (text) => {
    expect(parseAmount(text)).toBeNull();
  });
});

describe("calculate", () => {
  it("works out the default example", () => {
    const outcome = calculate(DEFAULT_INPUT);
    expect(outcome.ok && outcome.result.fee).toBe(1_178_750);
  });

  it("asks for a value when it is empty, zero or not a number", () => {
    for (const value of ["", "0", "abc"]) {
      expect(calculate({ ...DEFAULT_INPUT, value })).toEqual({
        ok: false,
        field: "value",
        message: MESSAGES.value,
      });
    }
  });

  it("asks for an exchange rate when dollars are chosen without one", () => {
    expect(calculate({ ...DEFAULT_INPUT, currency: "USD", value: "200000" })).toEqual({
      ok: false,
      field: "rate",
      message: MESSAGES.rate,
    });
  });

  it("converts dollars to colones before applying the scale", () => {
    const outcome = calculate({ ...DEFAULT_INPUT, currency: "USD", value: "200000", rate: "500" });
    expect(outcome.ok && outcome.valueInColones).toBe(100_000_000);
    expect(outcome.ok && outcome.result.fee).toBe(1_178_750);
  });

  it("refuses values beyond the supported range", () => {
    const outcome = calculate({ ...DEFAULT_INPUT, value: "2000000000000" });
    expect(outcome).toEqual({ ok: false, field: "value", message: MESSAGES.tooLarge });
  });
});

describe("URL state", () => {
  it("round-trips a non-default state", () => {
    const input = { value: "200000", currency: "USD", rate: "505.5", act: "half", vat: false } as const;
    expect(inputFromParams(new URLSearchParams(paramsFromInput(input)))).toEqual(input);
  });

  it("uses an empty query string for the default state", () => {
    expect(paramsFromInput(DEFAULT_INPUT)).toBe("");
    expect(inputFromParams(new URLSearchParams(""))).toEqual(DEFAULT_INPUT);
  });

  it("ignores unrecognized values", () => {
    expect(inputFromParams({ act: "bogus", currency: "EUR", vat: "maybe" })).toEqual({
      ...DEFAULT_INPUT,
    });
  });
});
