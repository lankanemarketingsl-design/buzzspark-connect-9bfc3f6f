import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";
import { TUITION_PATH, tuitionFaqs, tuitionServiceSchema, tuitionFaqSchema } from "./src/data/tuitionPackages";

const SITE_URL = "https://buzzconnect.lk";
import { additionalBB360Pages, BB360_SITE_URL, industryRouteById } from "./src/data/bb360IndustryRegistry";
import { getIndustryCampaigns } from "./src/data/bb360IndustryCampaigns";
import { privacyPolicyStaticHtml } from "./src/data/privacyPolicy";
import { seoLinksStaticHtml, isSeoService } from "./src/data/seoInternalLinks";
import { toCrawlableHtml } from "./src/prerender/crawlableHtml";
import { SOCIAL_MARKETING_PATH, socialMarketingSchemas } from "./src/data/socialMarketingPage";

interface RouteSeoEntry {
  route: string;
  title: string;
  description: string;
  canonical: string;
  h1: string;
  subtitle?: string;
  faqs?: { q: string; a: string }[];
  paragraphs?: string[];
}


const extractProp = (block: string, prop: string) => {
  const match = block.match(new RegExp(`${prop}="([^"]+)"`));
  return match?.[1]?.trim() ?? "";
};

const stripHtml = (value: string) => value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const toAbsoluteCanonical = (canonical: string, route: string) => {
  if (canonical.startsWith("http")) return canonical;
  const basePath = canonical || route || "/";
  return `${SITE_URL}${basePath}`;
};

const parseGraphicDesignSeo = (projectRoot: string): Map<string, { title: string; description: string; h1: string }> => {
  const dataFile = path.join(projectRoot, "src", "data", "graphicDesignServices.ts");
  if (!fs.existsSync(dataFile)) return new Map();
  const content = fs.readFileSync(dataFile, "utf8");
  const map = new Map<string, { title: string; description: string; h1: string }>();
  
  // Extract each service object's slug, metaTitle, metaDescription, h1
  const slugRegex = /slug:\s*"([^"]+)"/g;
  const allSlugs: string[] = [];
  for (const m of content.matchAll(slugRegex)) allSlugs.push(m[1]);
  
  for (const slug of allSlugs) {
    // Find the block for this slug
    const blockStart = content.indexOf(`slug: "${slug}"`);
    if (blockStart === -1) continue;
    const blockEnd = content.indexOf(`slug: "`, blockStart + 10);
    const block = content.substring(blockStart, blockEnd === -1 ? content.length : blockEnd);
    
    const metaTitle = block.match(/metaTitle:\s*"([^"]+)"/)?.[1] ?? "";
    const metaDescription = block.match(/metaDescription:\s*"([^"]+)"/)?.[1] ?? "";
    const h1 = block.match(/h1:\s*"([^"]+)"/)?.[1] ?? "";
    
    if (metaTitle) {
      map.set(slug, { title: metaTitle, description: metaDescription, h1 });
    }
  }
  return map;
};

interface ClusterSeo {
  title: string;
  description: string;
  h1: string;
  answer: string;
  faqs: { q: string; a: string }[];
}

// Social media cluster pages share one React template, so their SEO data is
// parsed from the data file instead of from a literal <SEOHead /> block.
const parseSocialClusterSeo = (projectRoot: string, fileName = "socialClusterPages.ts"): Map<string, ClusterSeo> => {
  const dataFile = path.join(projectRoot, "src", "data", fileName);
  const map = new Map<string, ClusterSeo>();
  if (!fs.existsSync(dataFile)) return map;
  const content = fs.readFileSync(dataFile, "utf8");

  const marker = /\n\s{4}slug:\s*"([^"]+)"/g;
  const positions: { slug: string; index: number }[] = [];
  for (const m of content.matchAll(marker)) positions.push({ slug: m[1], index: m.index ?? 0 });

  positions.forEach((pos, i) => {
    const block = content.slice(pos.index, positions[i + 1]?.index ?? content.length);
    const get = (prop: string) =>
      block.match(new RegExp(`${prop}:\\s*\\n?\\s*"((?:[^"\\\\]|\\\\.)*)"`))?.[1]?.replace(/\\"/g, '"') ?? "";
    const title = get("metaTitle");
    if (!title) return;
    const faqs: { q: string; a: string }[] = [];
    const faqBlock = block.match(/faqs:\s*\[([\s\S]*?)\n\s{4}\]/)?.[1] ?? "";
    const faqRegex = /q:\s*"((?:[^"\\]|\\.)*)",\s*a:\s*"((?:[^"\\]|\\.)*)"/g;
    for (const f of faqBlock.matchAll(faqRegex)) {
      faqs.push({ q: f[1].replace(/\\"/g, '"'), a: f[2].replace(/\\"/g, '"') });
    }
    map.set(pos.slug, {
      title,
      description: get("metaDescription"),
      h1: get("h1"),
      answer: get("answer"),
      faqs,
    });
  });

  return map;
};

const collectRouteSeo = (projectRoot: string): RouteSeoEntry[] => {
  const appFile = path.join(projectRoot, "src", "App.tsx");
  const appContent = fs.readFileSync(appFile, "utf8");

  const importMap = new Map<string, string>();
  const importRegex = /import\s+(\w+)\s+from\s+"(\.\/pages\/[^"]+)";/g;

  for (const match of appContent.matchAll(importRegex)) {
    const component = match[1];
    const relativeImport = match[2];
    const resolvedPath = path.join(projectRoot, "src", relativeImport.replace("./", ""));
    importMap.set(component, resolvedPath.endsWith(".tsx") ? resolvedPath : `${resolvedPath}.tsx`);
  }

  const graphicDesignSeo = parseGraphicDesignSeo(projectRoot);
  const socialClusterSeo = parseSocialClusterSeo(projectRoot);
  for (const [k, v] of parseSocialClusterSeo(projectRoot, "moneyServicePages.ts")) socialClusterSeo.set(k, v);
  const entries: RouteSeoEntry[] = [];
  const routeRegex = /<Route\s+path="([^"]+)"\s+element={<(\w+)\s*\/>}\s*\/>/g;

  for (const match of appContent.matchAll(routeRegex)) {
    const route = match[1];
    const component = match[2];

    if (route === "*") continue;

    // Check if this is a graphic design service route with dynamic SEO
    const slug = route.replace(/^\//, "");
    const gdSeo = graphicDesignSeo.get(slug);
    if (gdSeo) {
      entries.push({
        route,
        title: gdSeo.title,
        description: gdSeo.description,
        canonical: `${SITE_URL}${route}`,
        h1: gdSeo.h1,
      });
      continue;
    }

    const clusterSeo = socialClusterSeo.get(slug);
    if (clusterSeo) {
      entries.push({
        route,
        title: clusterSeo.title,
        description: clusterSeo.description,
        canonical: `${SITE_URL}${route}`,
        h1: clusterSeo.h1,
        paragraphs: [clusterSeo.answer],
        faqs: clusterSeo.faqs,
      });
      continue;
    }

    const componentPath = importMap.get(component);
    if (!componentPath || !fs.existsSync(componentPath)) continue;

    const pageContent = fs.readFileSync(componentPath, "utf8");
    const seoHeadBlock = pageContent.match(/<SEOHead[\s\S]*?\/>/)?.[0] ?? "";

    const title = extractProp(seoHeadBlock, "title") || "Buzz Connect | Digital Marketing Sri Lanka";
    const description =
      extractProp(seoHeadBlock, "description") ||
      "No.1 Email Marketing, SMS Marketing, WhatsApp Marketing & Digital Advertising Company in Sri Lanka.";
    const canonical = toAbsoluteCanonical(extractProp(seoHeadBlock, "canonical"), route);

    const serviceLayoutTitle = pageContent.match(/<ServicePageLayout[\s\S]*?title="([^"]+)"/)?.[1] ?? "";
    const inlineH1 = stripHtml(pageContent.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "");
    const h1 = serviceLayoutTitle || inlineH1 || title;

    const subtitle = pageContent.match(/<ServicePageLayout[\s\S]*?subtitle="([^"]+)"/)?.[1] ?? "";

    // Extract FAQs: pattern { q: "...", a: "..." }
    const faqs: { q: string; a: string }[] = [];
    // Allow optional trailing comma + whitespace/newlines before closing brace (multi-line objects)
    const faqRegex = /\{\s*q:\s*"((?:[^"\\]|\\.)*)"\s*,\s*a:\s*"((?:[^"\\]|\\.)*)"\s*,?\s*\}/g;
    for (const m of pageContent.matchAll(faqRegex)) {
      faqs.push({
        q: m[1].replace(/\\"/g, '"').replace(/\\n/g, " "),
        a: m[2].replace(/\\"/g, '"').replace(/\\n/g, " "),
      });
    }

    // Extract visible paragraph text from JSX <p>...</p>, stripping tags & expressions
    const paragraphs: string[] = [];
    const pRegex = /<p[^>]*>([\s\S]*?)<\/p>/g;
    for (const m of pageContent.matchAll(pRegex)) {
      const raw = m[1]
        .replace(/\{[^{}]*\}/g, " ") // strip JSX expressions
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      if (raw.length >= 40 && /[a-zA-Z]{4,}/.test(raw)) paragraphs.push(raw);
      if (paragraphs.length >= 12) break;
    }

    entries.push({ route, title, description, canonical, h1, subtitle, faqs: route === TUITION_PATH ? tuitionFaqs : faqs, paragraphs });
  }

  return entries;
};


const upsertTag = (html: string, regex: RegExp, replacement: string) =>
  regex.test(html) ? html.replace(regex, replacement) : html.replace("</head>", `  ${replacement}\n  </head>`);

const applyRouteSeo = (templateHtml: string, entry: RouteSeoEntry) => {
  let html = templateHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(entry.title)}</title>`);

  html = upsertTag(
    html,
    /<meta\s+name="description"[^>]*>/i,
    `<meta name="description" content="${escapeHtml(entry.description)}" />`,
  );
  html = upsertTag(
    html,
    /<link\s+rel="canonical"[^>]*>/i,
    `<link rel="canonical" href="${escapeHtml(entry.canonical)}" />`,
  );
  html = upsertTag(html, /<meta\s+property="og:title"[^>]*>/i, `<meta property="og:title" content="${escapeHtml(entry.title)}" />`);
  html = upsertTag(
    html,
    /<meta\s+property="og:description"[^>]*>/i,
    `<meta property="og:description" content="${escapeHtml(entry.description)}" />`,
  );
  html = upsertTag(html, /<meta\s+property="og:url"[^>]*>/i, `<meta property="og:url" content="${escapeHtml(entry.canonical)}" />`);
  html = upsertTag(html, /<meta\s+name="twitter:title"[^>]*>/i, `<meta name="twitter:title" content="${escapeHtml(entry.title)}" />`);
  html = upsertTag(
    html,
    /<meta\s+name="twitter:description"[^>]*>/i,
    `<meta name="twitter:description" content="${escapeHtml(entry.description)}" />`,
  );

  // Inject H1 + rich content OUTSIDE #root so it survives React hydration.
  // createRoot().render() wipes everything inside #root, so JS-executing crawlers
  // (Ubersuggest, Bing, etc.) would only see ~8 words if we put it inside.
  // Placing it as a sibling of #root keeps it in the DOM after hydration.
  // Visually hidden via clip-path sr-only pattern (accessible, not cloaking).
  const parts: string[] = [];
  parts.push(`<h1>${escapeHtml(entry.h1)}</h1>`);
  if (entry.subtitle) parts.push(`<p>${escapeHtml(entry.subtitle)}</p>`);
  if (entry.description) parts.push(`<p>${escapeHtml(entry.description)}</p>`);
  if (entry.paragraphs && entry.paragraphs.length) {
    for (const p of entry.paragraphs) parts.push(`<p>${escapeHtml(p)}</p>`);
  }
  if (entry.faqs && entry.faqs.length) {
    parts.push(`<h2>Frequently Asked Questions</h2>`);
    for (const f of entry.faqs) {
      parts.push(`<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`);
    }
  }
  parts.push(seoLinksStaticHtml(entry.route));
  const seoBlock = `<div id="seo-content" aria-hidden="true" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0">${parts.join("")}</div>`;
  // Place AFTER #root so React hydration doesn't wipe it
  html = isSeoService(entry.route)
    ? html.replace('<div id="root"></div>', `<div id="root">${seoBlock}</div>`)
    : html.replace('<div id="root"></div>', `<div id="root"></div>${seoBlock}`);


  return html;
};

interface JobSeoEntry {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  employmentType: string;
  datePosted: string;
  validThrough: string;
  identifier: string;
  salaryMin?: number;
  salaryMax?: number;
  schemaDescription: string;
}

const parseJobs = (projectRoot: string): JobSeoEntry[] => {
  const dataFile = path.join(projectRoot, "src", "data", "jobs.ts");
  if (!fs.existsSync(dataFile)) return [];
  const content = fs.readFileSync(dataFile, "utf8");
  const marker = /\n\s{4}slug:\s*"([^"]+)"/g;
  const positions: { slug: string; index: number }[] = [];
  for (const m of content.matchAll(marker)) positions.push({ slug: m[1], index: m.index ?? 0 });

  const entries: JobSeoEntry[] = [];
  positions.forEach((pos, i) => {
    const block = content.slice(pos.index, positions[i + 1]?.index ?? content.length);
    const get = (prop: string) => block.match(new RegExp(`${prop}:\\s*"((?:[^"\\\\]|\\\\.)*)"`))?.[1]?.replace(/\\"/g, '"') ?? "";
    const getNum = (prop: string) => {
      const n = block.match(new RegExp(`${prop}:\\s*(\\d+)`))?.[1];
      return n ? Number(n) : undefined;
    };
    const seoTitle = get("seoTitle");
    if (!seoTitle) return;
    entries.push({
      slug: pos.slug,
      title: get("title"),
      seoTitle,
      metaDescription: get("metaDescription"),
      h1: get("h1") || get("title"),
      employmentType: get("employmentType") || "FULL_TIME",
      datePosted: get("datePosted"),
      validThrough: get("validThrough"),
      identifier: get("identifier"),
      salaryMin: getNum("salaryMin"),
      salaryMax: getNum("salaryMax"),
      schemaDescription: get("schemaDescription") || get("metaDescription"),
    });
  });
  return entries;
};

const buildJobHtml = (template: string, job: JobSeoEntry) => {
  const canonical = `${SITE_URL}/careers/${job.slug}`;
  let html = applyRouteSeo(template, {
    route: `/careers/${job.slug}`,
    title: job.seoTitle,
    description: job.metaDescription,
    canonical,
    h1: job.h1,
    paragraphs: [job.schemaDescription],
  });

  const schema = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: `<p>${job.schemaDescription}</p>`,
    identifier: {
      "@type": "PropertyValue",
      name: "Buzz Connect",
      value: job.identifier,
    },
    datePosted: job.datePosted,
    validThrough: job.validThrough,
    employmentType: job.employmentType,
    ...(job.salaryMin && job.salaryMax
      ? {
          baseSalary: {
            "@type": "MonetaryAmount",
            currency: "LKR",
            value: {
              "@type": "QuantitativeValue",
              minValue: job.salaryMin,
              maxValue: job.salaryMax,
              unitText: "MONTH",
            },
          },
        }
      : {}),
    hiringOrganization: {
      "@type": "Organization",
      name: "BuzzConnect",
      sameAs: SITE_URL,
      logo: `${SITE_URL}/favicon.ico`,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Colombo",
        addressRegion: "Western Province",
        addressCountry: "LK",
      },
    },
    applicantLocationRequirements: { "@type": "Country", name: "Sri Lanka" },
    industry: "Digital Marketing",
    directApply: true,
    url: canonical,
  };

  const jsonLd = `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`;
  return html.replace("</head>", `  ${jsonLd}\n  </head>`);
};

interface Bb360ServiceSeoEntry {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  sections: { h2: string; body: string }[];
  reach: string;
  audience: string;
  priceFrom: string;
  industry: string;
  hero: string;
  promotions: { title: string; description: string }[];
  campaignIdeas: { title: string; description: string }[];
  faqs: { q: string; a: string }[];
}

const parseBb360ServicePages = (projectRoot: string): Bb360ServiceSeoEntry[] => {
  const dataFile = path.join(projectRoot, "src", "data", "bb360ServicePages.ts");
  if (!fs.existsSync(dataFile)) return [];
  const content = fs.readFileSync(dataFile, "utf8");
  const marker = /\n\s{4}slug:\s*"([^"]+)"/g;
  const positions: { slug: string; index: number }[] = [];
  for (const m of content.matchAll(marker)) positions.push({ slug: m[1], index: m.index ?? 0 });

  const entries: Bb360ServiceSeoEntry[] = [];
  positions.forEach((pos, i) => {
    const block = content.slice(pos.index, positions[i + 1]?.index ?? content.length);
    const get = (prop: string) =>
      block.match(new RegExp(`${prop}:\\s*\\n?\\s*"((?:[^"\\\\]|\\\\.)*)"`))?.[1]?.replace(/\\"/g, '"') ?? "";
    const metaTitle = get("metaTitle");
    if (!metaTitle) return;
    const sections: { h2: string; body: string }[] = [];
    const sectionRegex = /h2:\s*"((?:[^"\\]|\\.)*)"\s*,\s*body:\s*\n?\s*"((?:[^"\\]|\\.)*)"/g;
    for (const s of block.matchAll(sectionRegex)) {
      sections.push({ h2: s[1].replace(/\\"/g, '"'), body: s[2].replace(/\\"/g, '"') });
    }
    const pairList = (property: string, first: string, second: string) => {
      const section = block.match(new RegExp(`${property}:\\s*\\[([\\s\\S]*?)\\n\\s*\\],`))?.[1] ?? "";
      const pairRegex = new RegExp(`${first}:\\s*"((?:[^"\\\\]|\\\\.)*)"\\s*,\\s*${second}:\\s*"((?:[^"\\\\]|\\\\.)*)"`, "g");
      return Array.from(section.matchAll(pairRegex)).map((pair) => ({
        first: pair[1].replace(/\\"/g, '"'),
        second: pair[2].replace(/\\"/g, '"'),
      }));
    };
    const promotions = pairList("promotions", "title", "description").map((item) => ({ title: item.first, description: item.second }));
    const campaignIdeas = pairList("campaignIdeas", "title", "description").map((item) => ({ title: item.first, description: item.second }));
    const faqs = pairList("faqs", "q", "a").map((item) => ({ q: item.first, a: item.second }));
    entries.push({
      slug: pos.slug,
      metaTitle,
      metaDescription: get("metaDescription"),
      h1: get("h1"),
      sections,
      reach: get("reach"),
      audience: get("audience"),
      priceFrom: get("priceFrom"),
      industry: get("industry"),
      hero: get("hero"),
      promotions,
      campaignIdeas,
      faqs,
    });
  });
  const conversionFile = path.join(projectRoot, "src", "data", "bb360ConversionPages.json");
  if (!fs.existsSync(conversionFile)) return entries;
  const conversionPages = JSON.parse(fs.readFileSync(conversionFile, "utf8")) as Array<{
    slug: string;
    title: string;
    description: string;
    h1: string;
    hero: string;
    reachSub: string;
    services: { title: string; body: string }[];
    useCases: { title: string; body: string }[];
    faqs: { q: string; a: string }[];
    eyebrow: string;
  }>;
  const replacements = new Map(conversionPages.map((page) => [page.slug, page]));
  const extraEntries: Bb360ServiceSeoEntry[] = additionalBB360Pages.map(page => ({ slug: page.slug, metaTitle: page.title, metaDescription: page.description, h1: page.h1, sections: page.services.map(s => ({h2:s.title,body:s.body})), reach:"988,000+", audience:page.reachSub, priceFrom:"LKR 15,000", industry:page.eyebrow.replace("Brand Blast 360 · ",""), hero:page.hero, promotions:[], campaignIdeas:page.useCases.map(u => ({title:u.title,description:u.body})), faqs:page.faqs }));
  return [...entries, ...extraEntries].map((entry) => {
    const page = replacements.get(entry.slug);
    if (!page) return entry;
    return {
      ...entry,
      metaTitle: page.title.replace(" | Buzz Connect", ""),
      metaDescription: page.description,
      h1: page.h1,
      hero: page.hero,
      industry: page.eyebrow.replace("Brand Blast 360 · ", ""),
      audience: page.reachSub.replace(" reached across 5 channels", ""),
      sections: page.services.map((section) => ({ h2: section.title, body: section.body })),
      campaignIdeas: page.useCases.map((item) => ({ title: item.title, description: item.body })),
      faqs: page.faqs,
    };
  });
};

const buildBb360ServiceHtml = (template: string, entry: Bb360ServiceSeoEntry) => {
  const canonical = `${BB360_SITE_URL}/brand-blast-360/${entry.slug}`;
  const intro = entry.hero || `Promote one ${entry.industry.toLowerCase()} offer through Brand Blast 360 from ${entry.priceFrom}, live in 24 hours.`;
  const faqs = entry.faqs;
  const industryId = Object.entries(industryRouteById).find(([, route]) => route === `/brand-blast-360/${entry.slug}`)?.[0];
  const campaignPlans = industryId ? getIndustryCampaigns(industryId) : [];

  let html = applyRouteSeo(template, {
    route: `/brand-blast-360/${entry.slug}`,
    title: entry.metaTitle,
    description: entry.metaDescription,
    canonical,
    h1: entry.h1,
    paragraphs: [
      intro,
      ...campaignPlans.map(campaign => `${campaign.title}. ${campaign.points.join(" ")}`),
      ...entry.promotions.map((item) => `${item.title}. ${item.description}`),
      ...entry.campaignIdeas.map((item) => `${item.title}. ${item.description}`),
      ...entry.sections.map((s) => `${s.h2}. ${s.body}`),
    ],
    faqs,
  });

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Brand Blast 360 for ${entry.industry}`,
      serviceType: `${entry.industry} promotion campaign`,
      provider: { "@type": "Organization", name: "Buzz Connect", url: BB360_SITE_URL },
      areaServed: { "@type": "Country", name: "Sri Lanka" },
      description: entry.metaDescription,
      url: canonical,
      offers: { "@type": "Offer", price: "15000", priceCurrency: "LKR" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  const jsonLd = schema
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, "\\u003c")}</script>`)
    .join("\n  ");
  return html.replace("</head>", `  ${jsonLd}\n  </head>`).replace('<div id="root"></div>', '<div id="root">').replace(/(<div id="seo-content"[\s\S]*?<\/div>)/, '$1</div>');
};

const HIDDEN_STYLE = "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0";
const sameText = (value: string) => value.replace(/&#x27;|&#39;|'/g, "'").replace(/&quot;|"/g, '"').toLowerCase();

// Second pass: replace each page's short fallback with the text and links of the
// real rendered page, inside #root so React replaces it on load (one H1).
// A page that cannot be rendered keeps its short fallback; the build still succeeds.
const addRenderedPageContent = async (projectRoot: string, pages: { route: string; file: string }[]) => {
  const { createServer } = await import("vite");
  const server = await createServer({
    configFile: false,
    root: projectRoot,
    mode: "production",
    logLevel: "silent",
    appType: "custom",
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
    resolve: { alias: { "@": path.resolve(projectRoot, "src") } },
    // Production JSX: the React plugin would emit development calls that a production build lacks.
    esbuild: { jsx: "automatic", jsxDev: false },
  });
  const failed: string[] = [];
  try {
    const { render } = (await server.ssrLoadModule("/src/prerender/entry.tsx")) as { render: (url: string) => string };
    for (const { route, file } of pages) {
      try {
        const html = fs.readFileSync(file, "utf8");
        const fallback = html.match(/<div id="seo-content"[^>]*>([\s\S]*?)<\/div>/)?.[1] ?? "";
        let content = toCrawlableHtml(render(route));
        if (content.length < 200) {
          failed.push(route);
          continue;
        }
        if (!content.includes("<h1>")) content = (fallback.match(/<h1>[\s\S]*?<\/h1>/)?.[0] ?? "") + content;
        // Closed accordions are not rendered, so keep any question the page render missed.
        const seen = sameText(content);
        const missing = Array.from(fallback.matchAll(/<h3>([^<]*)<\/h3><p>([^<]*)<\/p>/g))
          .filter(([, question]) => !seen.includes(sameText(question)))
          .map(([pair]) => pair);
        if (missing.length) content += `<h2>More questions</h2>${missing.join("")}`;
        const block = `<div id="root"><div id="seo-content" aria-hidden="true" style="${HIDDEN_STYLE}">${content}</div></div>`;
        fs.writeFileSync(file, html.replace(/<div id="root">[\s\S]*<\/body>/, () => `${block}\n  </body>`), "utf8");
      } catch (error) {
        failed.push(route);
        console.warn(`[static-route-seo] Could not render ${route}: ${(error as Error).message}`);
      }
    }
  } finally {
    await server.close();
  }
  console.log(`[static-route-seo] Added page text and links to ${pages.length - failed.length}/${pages.length} pages.${failed.length ? ` Kept short fallback: ${failed.join(", ")}` : ""}`);
};

const staticRouteSeoPlugin = (): Plugin => ({
  name: "static-route-seo-plugin",
  apply: "build",
  enforce: "post",
  async closeBundle() {
    const projectRoot = __dirname;
    const distDir = path.join(projectRoot, "dist");
    const distIndex = path.join(distDir, "index.html");

    if (!fs.existsSync(distIndex)) {
      console.warn("[static-route-seo] dist/index.html not found. Skipping route HTML generation.");
      return;
    }

    const template = fs.readFileSync(distIndex, "utf8");
    const routeSeo = collectRouteSeo(projectRoot);

    routeSeo.forEach((entry) => {
      if (entry.route.includes(":")) return; // dynamic routes handled separately
      if (entry.route === "/") {
        fs.writeFileSync(path.join(distDir, "index.html"), applyRouteSeo(template, entry), "utf8");
      } else {
        const slug = entry.route.replace(/^\//, "");
        // Remove old folder-based file if it exists (e.g. dist/sms-marketing/index.html)
        const oldFolder = path.join(distDir, slug);
        if (fs.existsSync(oldFolder) && fs.statSync(oldFolder).isDirectory()) {
          fs.rmSync(oldFolder, { recursive: true });
        }
        // Create flat file (e.g. dist/sms-marketing.html)
        const flatPath = path.join(distDir, `${slug}.html`);
        fs.mkdirSync(path.dirname(flatPath), { recursive: true });
        let routeHtml = applyRouteSeo(template, entry);
        if (entry.route === SOCIAL_MARKETING_PATH) {
          routeHtml = routeHtml.replace("</head>", `<script type="application/ld+json" data-seo-head="true">${JSON.stringify(socialMarketingSchemas).replace(/</g, "\\u003c")}</script></head>`);
        }
        if (entry.route === "/privacy-policy") {
          // Complete policy replaces the generic fallback inside React's root.
          routeHtml = routeHtml.replace(/<div id="seo-content"[\s\S]*?<\/div>/, "");
          routeHtml = routeHtml.replace('<div id="root"></div>', `<div id="root">${privacyPolicyStaticHtml()}</div>`);
        }
        if (entry.route === TUITION_PATH) {
          routeHtml = routeHtml.replace("</head>", `<script type="application/ld+json">${JSON.stringify([tuitionServiceSchema, tuitionFaqSchema]).replace(/</g, "\\u003c")}</script></head>`);
          // This page's static fallback belongs inside React's root: one H1 after rendering.
          routeHtml = routeHtml.replace('<div id="root"></div>', '<div id="root">').replace('<div id="seo-content"', '<div id="seo-content"').replace(/(<div id="seo-content"[\s\S]*?<\/div>)/, '$1</div>');
        }
        fs.writeFileSync(flatPath, routeHtml, "utf8");
      }
    });

    // Pre-render each job vacancy page (/careers/<slug>) with JobPosting schema
    const jobEntries = parseJobs(projectRoot);
    const careersDir = path.join(distDir, "careers");
    if (jobEntries.length) fs.mkdirSync(careersDir, { recursive: true });
    jobEntries.forEach((job) => {
      fs.writeFileSync(path.join(careersDir, `${job.slug}.html`), buildJobHtml(template, job), "utf8");
    });

    // Pre-render each Brand Blast 360 industry service page
    const bb360Entries = parseBb360ServicePages(projectRoot);
    const bb360Dir = path.join(distDir, "brand-blast-360");
    if (bb360Entries.length) fs.mkdirSync(bb360Dir, { recursive: true });
    bb360Entries.forEach((entry) => {
      fs.writeFileSync(
        path.join(bb360Dir, `${entry.slug}.html`),
        buildBb360ServiceHtml(template, entry),
        "utf8",
      );
    });

    console.log(
      `[static-route-seo] Generated static SEO HTML for ${routeSeo.length} routes, ${jobEntries.length} job pages and ${bb360Entries.length} Brand Blast 360 industry pages.`,
    );

    const pages = [
      ...routeSeo
        .filter((entry) => !entry.route.includes(":") && !entry.route.startsWith("/admin") && entry.route !== "/privacy-policy")
        .map((entry) => ({ route: entry.route, file: path.join(distDir, entry.route === "/" ? "index.html" : `${entry.route.slice(1)}.html`) })),
      ...jobEntries.map((job) => ({ route: `/careers/${job.slug}`, file: path.join(careersDir, `${job.slug}.html`) })),
      ...bb360Entries.map((entry) => ({ route: `/brand-blast-360/${entry.slug}`, file: path.join(bb360Dir, `${entry.slug}.html`) })),
    ].filter((page) => fs.existsSync(page.file));
    try {
      await addRenderedPageContent(projectRoot, pages);
    } catch (error) {
      console.warn(`[static-route-seo] Page text step skipped: ${(error as Error).message}`);
    }
  },
});


// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger(), staticRouteSeoPlugin()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
