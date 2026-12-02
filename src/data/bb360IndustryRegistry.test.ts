import { describe,it,expect } from "vitest";
import { readFileSync } from "node:fs";
import { tuitionServiceSchema } from "./tuitionPackages";
import { industries } from "./bb360UseCases";
import { BB360_SITE_URL,bb360ConversionPages,bb360IndustryDirectory,industryRouteById } from "./bb360IndustryRegistry";
import { moneyServicePages } from "./moneyServicePages";
describe("Brand Blast industry URLs",()=>{
  it.each(industries.map(i=>[i.id,i.name]))("%s has its own campaign page",id=>{
    expect(industryRouteById[id]).toMatch(/^\/brand-blast-360\/[a-z-]+$/);
    expect(bb360IndustryDirectory.some(p=>p.path===industryRouteById[id])).toBe(true);
  });
  it("includes all fifteen industries plus tuition",()=>{
    expect(bb360IndustryDirectory).toHaveLength(16);
    expect(bb360IndustryDirectory.map(p=>p.path)).toContain("/tuition-class-marketing-sri-lanka");
  });
  it("has unique industry titles and descriptions",()=>{
    expect(new Set(bb360ConversionPages.map(p=>p.title)).size).toBe(bb360ConversionPages.length);
    expect(new Set(bb360ConversionPages.map(p=>p.description)).size).toBe(bb360ConversionPages.length);
  });
  it("uses the published site for canonicals",()=>expect(BB360_SITE_URL).toBe("https://buzzconnect.lk"));
  it("lists only the requested canonical domain in the sitemap",()=>{
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
    expect(urls.every(url => new URL(url).origin === "https://buzzconnect.lk")).toBe(true);
    expect(new Set(urls).size).toBe(urls.length);
  });
  it("lists every money service page in the sitemap",()=>{
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
    const missing = moneyServicePages
      .map(p => `${BB360_SITE_URL}/${p.slug}`)
      .filter(url => !urls.includes(url));
    expect(missing).toEqual([]);
  });
  it("keeps private, noindex and redirecting routes out of the sitemap",()=>{
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
    const excluded = [
      "/admin", "/admin/login", "/admin/opt-ins", "/admin/opt-outs", "/admin/reset-password",
      "/manage-messages", "/subscribe", "/unsubscribe", "/opt-in",
      "/digital-marketing-company-sri-lanka",
      "/how-to-choose-digital-marketing-agency",
      "/email-vs-sms-vs-whatsapp-marketing",
    ].map(path => `${BB360_SITE_URL}${path}`);
    expect(urls.filter(url => excluded.includes(url))).toEqual([]);
  });
  it("uses the requested domain in tuition service and offer URLs",()=>{
    expect(tuitionServiceSchema.url).toBe("https://buzzconnect.lk/tuition-class-marketing-sri-lanka");
    expect(tuitionServiceSchema.provider.url).toBe("https://buzzconnect.lk");
    expect(tuitionServiceSchema.offers.every(offer => new URL(offer.url).origin === "https://buzzconnect.lk")).toBe(true);
  });
});