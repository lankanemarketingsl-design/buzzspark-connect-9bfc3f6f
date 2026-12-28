import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { priorityTargets } from "./priorityLinks";
import { growthSections } from "./growthSections";
import { toCrawlableHtml } from "@/prerender/crawlableHtml";

const pages = new Set(
  [...readFileSync("public/sitemap.xml", "utf8").matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname),
);

describe("SEO plan links and sections", () => {
  it("only links between existing pages, never to itself", () => {
    for (const target of priorityTargets) {
      expect(pages, target.to).toContain(target.to);
      for (const from of target.from) {
        expect(pages, from).toContain(from);
        expect(from).not.toBe(target.to);
      }
    }
  });

  it("puts every added section on an existing page with existing link targets", () => {
    for (const [route, section] of Object.entries(growthSections)) {
      expect(pages, route).toContain(route);
      const links = [...(section.blocks ?? []), ...(section.table?.rows ?? [])].flatMap((item) => item.link ?? []);
      for (const link of links) expect(pages, link.to).toContain(link.to);
    }
  });

  it("shows the published SEO package prices on the SEO cost page", () => {
    expect(growthSections["/seo-cost-sri-lanka"].table?.head).toEqual([
      "What you get",
      "Starter: LKR 30,000 monthly",
      "Growth: LKR 60,000 monthly",
      "Premium: LKR 100,000 monthly",
    ]);
  });

  it("keeps page text and links for search readers but drops decoration", () => {
    expect(
      toCrawlableHtml('<div class="a"><h2>Title</h2><svg><path d="M0"/></svg><div aria-hidden="true"><p>copy</p></div><p>Read <a class="b" href="/seo-sri-lanka">this</a></p></div>'),
    ).toBe('<h2>Title</h2><p>Read <a href="/seo-sri-lanka">this</a></p>');
  });
});
