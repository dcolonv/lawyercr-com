import { describe, expect, it } from "vitest";
import { formatColones, formatDate, joinList, latestDate } from "./format";

describe("formatDate", () => {
  it("prints day, month and year without shifting the day", () => {
    expect(formatDate("2026-12-07")).toBe("7 Dec 2026");
    expect(formatDate("2026-12-07", "long")).toBe("7 December 2026");
    expect(formatDate("2026-01-01")).toBe("1 Jan 2026");
    expect(formatDate("2026-12-31", "long")).toBe("31 December 2026");
  });

  it("returns anything that is not an ISO date unchanged", () => {
    expect(formatDate("December 2026")).toBe("December 2026");
    expect(formatDate("2026-13-40")).toBe("2026-13-40");
  });
});

describe("joinList", () => {
  it("joins with commas and a final conjunction", () => {
    expect(joinList([])).toBe("");
    expect(joinList(["a"])).toBe("a");
    expect(joinList(["a", "b"])).toBe("a and b");
    expect(joinList(["a", "b", "c"], "or")).toBe("a, b or c");
  });
});

describe("latestDate", () => {
  it("picks the newest ISO date", () => {
    expect(latestDate(["2026-01-02", "2026-12-07", "2025-12-31"])).toBe("2026-12-07");
  });
});

describe("formatColones", () => {
  it("groups thousands and keeps cents only when there are any", () => {
    expect(formatColones(1178750)).toContain("1,178,750");
    expect(formatColones(153237.5)).toContain("153,237.5");
  });
});
