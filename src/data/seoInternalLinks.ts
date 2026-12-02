import { moneyServicePages, type MoneyLink } from "./moneyServicePages";

/** One destination per search intent; the existing broad SEO page remains the pillar. */
export const SEO_PILLAR: MoneyLink = { label: "SEO services in Sri Lanka", to: "/seo-sri-lanka" };
export const seoTopicGroups = [
  { heading: "SEO strategy and plans", slugs: ["seo-agency-sri-lanka", "seo-packages-sri-lanka", "seo-audit-sri-lanka"] },
  { heading: "AI search and answers", slugs: ["ai-seo-sri-lanka", "answer-engine-optimization-sri-lanka", "generative-engine-optimization-sri-lanka", "ai-visibility-check"] },
  { heading: "Website content and technical health", slugs: ["technical-seo-sri-lanka", "seo-content-writing-sri-lanka", "link-building-sri-lanka"] },
  { heading: "Local and industry SEO", slugs: ["local-seo-sri-lanka", "google-business-profile-optimization-sri-lanka", "seo-company-colombo", "ecommerce-seo-sri-lanka", "hotel-seo-sri-lanka"] },
];

const nextSteps: Record<string, string[]> = {
  "seo-agency-sri-lanka": ["seo-audit-sri-lanka", "seo-packages-sri-lanka", "ai-seo-sri-lanka", "seo-company-colombo"],
  "seo-packages-sri-lanka": ["seo-audit-sri-lanka", "seo-agency-sri-lanka", "local-seo-sri-lanka", "ai-seo-sri-lanka"],
  "seo-audit-sri-lanka": ["technical-seo-sri-lanka", "seo-content-writing-sri-lanka", "link-building-sri-lanka", "seo-packages-sri-lanka"],
  "ai-seo-sri-lanka": ["answer-engine-optimization-sri-lanka", "generative-engine-optimization-sri-lanka", "ai-visibility-check", "technical-seo-sri-lanka"],
  "answer-engine-optimization-sri-lanka": ["ai-seo-sri-lanka", "seo-content-writing-sri-lanka", "generative-engine-optimization-sri-lanka", "ai-visibility-check"],
  "generative-engine-optimization-sri-lanka": ["ai-seo-sri-lanka", "answer-engine-optimization-sri-lanka", "link-building-sri-lanka", "ai-visibility-check"],
  "ai-visibility-check": ["ai-seo-sri-lanka", "answer-engine-optimization-sri-lanka", "generative-engine-optimization-sri-lanka", "seo-audit-sri-lanka"],
  "technical-seo-sri-lanka": ["seo-audit-sri-lanka", "ecommerce-seo-sri-lanka", "seo-content-writing-sri-lanka", "ai-seo-sri-lanka"],
  "seo-content-writing-sri-lanka": ["answer-engine-optimization-sri-lanka", "seo-audit-sri-lanka", "link-building-sri-lanka", "ecommerce-seo-sri-lanka"],
  "link-building-sri-lanka": ["seo-content-writing-sri-lanka", "generative-engine-optimization-sri-lanka", "seo-audit-sri-lanka", "seo-agency-sri-lanka"],
  "local-seo-sri-lanka": ["google-business-profile-optimization-sri-lanka", "seo-company-colombo", "hotel-seo-sri-lanka", "seo-content-writing-sri-lanka"],
  "google-business-profile-optimization-sri-lanka": ["local-seo-sri-lanka", "seo-company-colombo", "hotel-seo-sri-lanka"],
  "seo-company-colombo": ["local-seo-sri-lanka", "google-business-profile-optimization-sri-lanka", "seo-agency-sri-lanka", "seo-packages-sri-lanka"],
  "ecommerce-seo-sri-lanka": ["technical-seo-sri-lanka", "seo-content-writing-sri-lanka", "seo-audit-sri-lanka"],
  "hotel-seo-sri-lanka": ["local-seo-sri-lanka", "google-business-profile-optimization-sri-lanka", "technical-seo-sri-lanka", "seo-content-writing-sri-lanka"],
};
const articleSteps: Record<string, string[]> = {
  "best-seo-company-sri-lanka": ["seo-agency-sri-lanka", "seo-audit-sri-lanka"],
  "best-seo-services-sri-lanka": ["seo-agency-sri-lanka", "local-seo-sri-lanka"],
  "seo-cost-sri-lanka": ["seo-packages-sri-lanka", "seo-audit-sri-lanka"],
  "how-seo-works-sri-lanka": ["technical-seo-sri-lanka", "seo-content-writing-sri-lanka"],
  "seo-why-it-matters-sri-lanka": ["ai-seo-sri-lanka", "ai-visibility-check"],
  "seo-consultant-sri-lanka": ["seo-audit-sri-lanka", "seo-company-colombo"],
  "seo-specialist-sri-lanka": ["technical-seo-sri-lanka", "link-building-sri-lanka"],
  "seo-services-sri-lanka": ["local-seo-sri-lanka", "google-business-profile-optimization-sri-lanka"],
  "seo-vs-paid-ads-sri-lanka": ["seo-packages-sri-lanka", "ecommerce-seo-sri-lanka"],
  "seo-investment-long-term-strategy-sri-lanka": ["seo-content-writing-sri-lanka", "link-building-sri-lanka"],
  "seo-case-studies-sri-lanka": ["hotel-seo-sri-lanka", "ecommerce-seo-sri-lanka"],
  "digital-marketing-trends-sri-lanka": ["ai-seo-sri-lanka", "answer-engine-optimization-sri-lanka", "generative-engine-optimization-sri-lanka"],
  "hotel-marketing-sri-lanka": ["hotel-seo-sri-lanka", "google-business-profile-optimization-sri-lanka"],
  "ecommerce-website-development-sri-lanka": ["ecommerce-seo-sri-lanka", "technical-seo-sri-lanka"],
  "web-development-company-sri-lanka": ["technical-seo-sri-lanka", "seo-audit-sri-lanka"],
  "web-design-colombo": ["seo-company-colombo", "local-seo-sri-lanka"],
};
const reasons: Record<string, string> = {
  "seo-agency-sri-lanka": "Compare ongoing strategy, responsibilities and reporting with our",
  "seo-packages-sri-lanka": "Compare the scope of ongoing work in our",
  "seo-audit-sri-lanka": "Identify the issues to prioritise with an",
  "ai-seo-sri-lanka": "Bring Google optimisation and AI discovery together with",
  "answer-engine-optimization-sri-lanka": "Structure customer questions and direct answers through",
  "generative-engine-optimization-sri-lanka": "Improve consistent brand facts and source mentions through",
  "ai-visibility-check": "Establish a starting point for AI mentions with an",
  "technical-seo-sri-lanka": "Address crawling, indexing and website performance with",
  "seo-content-writing-sri-lanka": "Develop useful service pages and supporting guides with",
  "link-building-sri-lanka": "Support useful pages with relevant external mentions through",
  "local-seo-sri-lanka": "Connect city-based website searches and Maps visibility with",
  "google-business-profile-optimization-sri-lanka": "Improve your eligible business listing through",
  "seo-company-colombo": "Plan search visibility for a Colombo business with our",
  "ecommerce-seo-sri-lanka": "Prioritise product and category search visibility with",
  "hotel-seo-sri-lanka": "Plan property and destination search visibility with",
};
export interface SeoContextLink extends MoneyLink { before: string }
export const seoLinksFor = (route: string): SeoContextLink[] => {
  const slug = route.replace(/^\/+|\/+$/g, "");
  return (nextSteps[slug] ?? articleSteps[slug] ?? []).flatMap((target) => {
    const page = moneyServicePages.find((p) => p.slug === target);
    return page && target !== slug ? [{ to: `/${target}`, label: page.h1, before: reasons[target] ?? "Explore" }] : [];
  });
};
export const isSeoService = (route: string) => seoTopicGroups.some((g) => g.slugs.includes(route.replace(/^\/+|\/+$/g, "")));
export const seoHubGroups = () => seoTopicGroups.map((group) => ({
  heading: group.heading,
  links: group.slugs.flatMap((slug) => {
    const page = moneyServicePages.find((p) => p.slug === slug);
    return page ? [{ label: page.h1, to: `/${slug}` }] : [];
  }),
}));
export const seoResourceLinks = [
  { label: "How SEO works in Sri Lanka", to: "/how-seo-works-sri-lanka" },
  { label: "Choosing an SEO consultant", to: "/seo-consultant-sri-lanka" },
  { label: "SEO and paid ads compared", to: "/seo-vs-paid-ads-sri-lanka" },
];
const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** Exact same destinations and contextual copy as the browser, for non-JS crawlers. */
export const seoLinksStaticHtml = (route: string) => {
  if (route === SEO_PILLAR.to) return `<section><h2>Explore SEO and AI search services</h2>${seoHubGroups().map((g) => `<h3>${escape(g.heading)}</h3><ul>${g.links.map((l) => `<li><a href="${escape(l.to)}">${escape(l.label)}</a></li>`).join("")}</ul>`).join("")}</section>`;
  const links = seoLinksFor(route);
  if (!links.length) return "";
  return `<section><h2>Related search services</h2><p>For the complete strategy, explore our <a href="${SEO_PILLAR.to}">${SEO_PILLAR.label}</a>.</p><ul>${links.map((l) => `<li>${escape(l.before)} <a href="${escape(l.to)}">${escape(l.label)}</a>.</li>`).join("")}</ul></section>`;
};
