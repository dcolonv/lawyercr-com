import { describe, expect, it } from "vitest";
import { firms } from "../data/firms";
import { isPracticeAreaId, isRegionId, languageNames } from "../data/taxonomy";

/** Words that turn a description into an advertisement. A listing states facts only. */
const PRAISE =
  /\b(best|leading|top|premier|renowned|prestigious|trusted|award|awards|expert|experts|experienced|excellent|outstanding|reputable|recommended|highly|finest|elite|world-class)\b/i;

describe("firm data", () => {
  it("has entries", () => {
    expect(firms.length).toBeGreaterThan(0);
  });

  it("uses unique, well-formed ids in id order", () => {
    const ids = firms.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(ids).toEqual([...ids].sort());
  });

  it("does not list the same website twice", () => {
    const hosts = firms.map((f) => new URL(f.website).hostname.replace(/^www\./, ""));
    expect(new Set(hosts).size).toBe(hosts.length);
  });

  for (const firm of firms) {
    describe(firm.id, () => {
      it("has a name and an https website", () => {
        expect(firm.name.trim().length).toBeGreaterThan(1);
        expect(new URL(firm.website).protocol).toBe("https:");
      });

      it("has its offices in known regions, without repeats, or says it has no office address", () => {
        // An empty list is allowed only for a site that gives no office address, and the reader is told.
        if (firm.offices.length === 0) expect(firm.summary).toMatch(/no office address/);
        for (const office of firm.offices) {
          expect(office.city.trim()).not.toBe("");
          expect(isRegionId(office.region)).toBe(true);
        }
        const cities = firm.offices.map((o) => o.city);
        expect(new Set(cities).size).toBe(cities.length);
      });

      it("lists known practice areas, without repeats", () => {
        expect(firm.practiceAreas.length).toBeGreaterThan(0);
        for (const id of firm.practiceAreas) expect(isPracticeAreaId(id)).toBe(true);
        expect(new Set(firm.practiceAreas).size).toBe(firm.practiceAreas.length);
      });

      it("uses language codes that have a name", () => {
        expect(firm.siteLanguages.length + firm.statedLanguages.length).toBeGreaterThan(0);
        for (const code of [...firm.siteLanguages, ...firm.statedLanguages]) {
          expect(languageNames[code], code).toBeTruthy();
        }
      });

      it("names its sources and the day it was checked", () => {
        expect(firm.sources.length).toBeGreaterThan(0);
        for (const source of firm.sources) expect(new URL(source).protocol).toBe("https:");
        expect(firm.lastVerified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(Number.isNaN(Date.parse(firm.lastVerified))).toBe(false);
      });

      it("describes the firm in one neutral sentence", () => {
        expect(firm.summary.length).toBeGreaterThan(30);
        expect(firm.summary.length).toBeLessThan(260);
        expect(firm.summary).not.toMatch(PRAISE);
        expect(firm.summary.trim().endsWith(".")).toBe(true);
      });

      it("keeps optional fields plausible", () => {
        if (firm.founded !== undefined) {
          expect(firm.founded).toBeGreaterThan(1800);
          expect(firm.founded).toBeLessThanOrEqual(Number(firm.lastVerified.slice(0, 4)));
        }
        for (const listing of firm.listedIn ?? []) {
          expect(listing.label.trim()).not.toBe("");
          expect(new URL(listing.url).protocol).toBe("https:");
        }
        if (firm.sponsored) {
          expect(firm.sponsored.since).toMatch(/^\d{4}-\d{2}-\d{2}$/);
          expect(firm.sponsored.paidThrough).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        }
      });

      it("records contact details in a form the links can use", () => {
        const contact = firm.contact;
        if (!contact) return;
        // A block with nothing to reach the firm by should not exist.
        expect(contact.phone ?? contact.whatsapp ?? contact.email ?? contact.page).toBeTruthy();
        // Country code and number, digits only: goes straight into tel: and wa.me links.
        for (const number of [contact.phone, contact.whatsapp]) {
          if (number !== undefined) expect(number).toMatch(/^\+[1-9]\d{7,14}$/);
        }
        if (contact.email !== undefined) {
          expect(contact.email).toMatch(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/);
        }
        if (contact.page !== undefined) {
          expect(new URL(contact.page).protocol).toBe("https:");
          // The contact page is the firm’s own, not a directory’s.
          const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");
          expect(host(contact.page)).toBe(host(firm.website));
        }
        expect(contact.read).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(Number.isNaN(Date.parse(contact.read))).toBe(false);
      });
    });
  }
});
