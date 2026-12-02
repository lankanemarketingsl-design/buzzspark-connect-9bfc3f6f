import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { moneyServicePages } from "./moneyServicePages";
import { SEO_PILLAR, isSeoService, seoHubGroups, seoLinksFor } from "./seoInternalLinks";

const seoPages = moneyServicePages.filter((page) => page.hub.to === SEO_PILLAR.to);
const app = readFileSync("src/App.tsx", "utf8");
const routes = new Set(Array.from(app.matchAll(/<Route\s+path="([^"]+)"/g), (match) => match[1]));

describe("SEO internal link architecture", () => {
  it("keeps the existing SEO URL as the broad-topic pillar", () => {
    expect(SEO_PILLAR.to).toBe("/seo-sri-lanka");
    expect(routes.has(SEO_PILLAR.to)).toBe(true);
    expect(seoPages.every((page) => page.hub.to === "/seo-sri-lanka")).toBe(true);
  });
  it("gives every SEO service exactly one topic-group placement", () => {
    const targets = seoHubGroups().flatMap((group) => group.links.map((link) => link.to));
    expect(targets.length).toBe(seoPages.length);
    expect(new Set(targets).size).toBe(targets.length);
    expect([...targets].sort()).toEqual(seoPages.map((page) => `/${page.slug}`).sort());
  });
  it("uses only existing destinations without self-links or repeated targets", () => {
    for (const route of routes) {
      const links = seoLinksFor(route);
      expect(new Set(links.map((link) => link.to)).size).toBe(links.length);
      for (const link of links) {
        expect(routes.has(link.to), `${route} links to missing ${link.to}`).toBe(true);
        expect(link.to).not.toBe(route);
      }
    }
  });
  it("gives every SEO service contextual inbound links beyond global navigation", () => {
    for (const page of seoPages) {
      const target = `/${page.slug}`;
      const sources = [...routes].filter((route) => seoLinksFor(route).some((link) => link.to === target));
      expect(sources.filter(isSeoService).length, `${target} needs related-service support`).toBeGreaterThanOrEqual(2);
      expect(seoLinksFor(target).length, `${target} needs relevant next steps`).toBeGreaterThanOrEqual(3);
    }
  });
  it("keeps AI intent destinations distinct and does not introduce SEO training", () => {
    const targets = seoLinksFor("/ai-seo-sri-lanka").map((link) => link.to);
    expect(targets).toContain("/answer-engine-optimization-sri-lanka");
    expect(targets).toContain("/generative-engine-optimization-sri-lanka");
    expect([...routes].flatMap(seoLinksFor).some((link) => link.to.includes("seo-training"))).toBe(false);
  });
});
