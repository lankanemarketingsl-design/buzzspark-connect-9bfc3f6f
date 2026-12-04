import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { moneyServicePages } from "./moneyServicePages";
import { moneyExtras } from "./moneyPageExtras";
import { moneyGuides } from "./moneyPageGuides";

const app = readFileSync("src/App.tsx", "utf8");
const routes = new Set(Array.from(app.matchAll(/<Route\s+path="([^"]+)"/g), (m) => m[1]));

describe("money service pages", () => {
  it("every page has a route and only links to existing routes", () => {
    for (const page of moneyServicePages) {
      expect(routes.has(`/${page.slug}`), page.slug).toBe(true);
      const links = [page.hub, ...page.related, ...(moneyExtras[page.slug]?.guides ?? [])];
      for (const l of [...links, ...(moneyGuides[page.slug]?.blocks.flatMap((b) => b.links ?? []) ?? [])]) expect(routes.has(l.to), `${page.slug} -> ${l.to}`).toBe(true);
    }
  });
  it("keeps titles, descriptions and URLs unique and within search limits", () => {
    const titles = moneyServicePages.map((p) => p.metaTitle);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(moneyServicePages.map((p) => p.slug)).size).toBe(moneyServicePages.length);
    for (const p of moneyServicePages) {
      expect(p.slug).toMatch(/^[a-z0-9-]+$/);
      expect(p.metaDescription.length, p.slug).toBeLessThanOrEqual(160);
    }
  });
});
