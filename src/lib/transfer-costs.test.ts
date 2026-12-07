import { describe, expect, it } from "vitest";
import { barStamp, transferCharges } from "./transfer-costs";

const amounts = (value: number) =>
  Object.fromEntries(transferCharges(value).rows.map((row) => [row.id, row.amount]));

describe("transferCharges", () => {
  it("works out the charges on a ₡100,000,000 transfer", () => {
    expect(amounts(100_000_000)).toEqual({
      transferTax: 1_500_000,
      registry: 500_000,
      municipalStamp: 200_000,
      agrarianStamp: 150_000,
      barStamp: 16_500,
      archiveStamp: 20,
    });
    const result = transferCharges(100_000_000);
    expect(result.total).toBe(2_366_520);
    expect(result.shareOfValue).toBeCloseTo(0.0236652, 7);
  });

  it("works out the charges on a ₡33,000,000 transfer", () => {
    expect(amounts(33_000_000)).toEqual({
      transferTax: 495_000,
      registry: 165_000,
      municipalStamp: 66_000,
      agrarianStamp: 49_500,
      barStamp: 11_000,
      archiveStamp: 20,
    });
    expect(transferCharges(33_000_000).total).toBe(786_520);
  });

  it("counts a started thousand as a whole one for the registry fee and agrarian stamp", () => {
    const a = amounts(10_000_500);
    expect(a.registry).toBe(10_001 * 5);
    expect(a.agrarianStamp).toBe(10_001 * 1.5);
    expect(a.transferTax).toBe(150_007.5);
    expect(a.municipalStamp).toBe(20_001);
  });

  it("uses the lower archive stamp under ₡100,000", () => {
    expect(amounts(99_999).archiveStamp).toBe(10);
    expect(amounts(100_000).archiveStamp).toBe(20);
  });

  it("rejects values that are not positive numbers", () => {
    for (const bad of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => transferCharges(bad)).toThrow(RangeError);
    }
  });
});

describe("barStamp", () => {
  it("follows the decree's bands", () => {
    const cases: [number, number][] = [
      [1, 0],
      [250_000, 0],
      [250_001, 1_100],
      [1_000_000, 1_100],
      [1_000_001, 2_200],
      [5_000_000, 2_200],
      [5_000_001, 5_500],
      [25_000_000, 5_500],
      [25_000_001, 11_000],
      [50_000_000, 11_000],
      [50_000_001, 16_500],
      [100_000_000, 16_500],
      [100_000_001, 27_500],
      [499_999_999, 27_500],
      [500_000_000, 55_000],
      [5_000_000_000, 55_000],
    ];
    for (const [value, stamp] of cases) expect(barStamp(value), String(value)).toBe(stamp);
  });
});
