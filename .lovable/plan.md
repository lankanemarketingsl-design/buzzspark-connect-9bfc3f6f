# 10 new money pages for digital, social, SEO and AEO

Research: Semrush, Sri Lanka market (lk), checked against the 204 pages already in the sitemap. Volumes are Semrush estimates; "—" means Semrush has no data (unknown, not zero). No existing page, URL or ranking copy changes. All prices "Price on request", no testimonials or invented results.

## What the research shows
| Search term (Sri Lanka) | Est. volume/mo | Difficulty | Do we have a page? |
|---|---|---|---|
| digital marketing company | 1,300 | 39 | Yes (keep) |
| digital marketing agency | 480 | 45 | Only a "best agency" article |
| marketing agency | 210 | 46 | No |
| digital marketing services (+ sri lanka) | 170 | 0 | No |
| digital marketing sri lanka | 170 | 0 | No exact service page |
| photography sri lanka / product photography | 140 / 30 | 0 | No |
| content marketing | 90 | 0 | No |
| social media management | 90 | 0 | Yes (keep) |
| influencer marketing | 50 | 0 | No |
| pr agency / media buying / creative agency | 20–30 | 0 | No |
| video production sri lanka | 20 | 0 | Only video editing |
| ai marketing | 20 | 0 | No |
| digital marketing agency colombo, digital marketing packages, landing page design | — | — | No |

## The 10 page ideas (priority order)
1. /digital-marketing-agency-sri-lanka — biggest uncovered money term (480/mo).
2. /digital-marketing-services-sri-lanka — full service menu page, low difficulty.
3. /digital-marketing-packages-sri-lanka — package comparison (Starter / Growth / Dominate, price on request).
4. /digital-marketing-agency-colombo — local intent, pairs with /web-design-colombo and /seo-company-colombo.
5. /content-marketing-sri-lanka — blogs, articles, AEO-ready content; feeds SEO cluster.
6. /influencer-marketing-sri-lanka — social cluster spoke (confirm you offer this).
7. /video-production-sri-lanka — ads, reels, corporate video; links to video editing and animated video.
8. /product-photography-sri-lanka — ecommerce and social content (confirm you offer this).
9. /ai-marketing-sri-lanka — AI-assisted campaigns + AI search visibility; links to AI SEO, AEO, GEO.
10. /media-buying-sri-lanka — buying across Meta, Google, programmatic, banners (PR agency page optional if you offer PR).

## Internal link plan
```text
            /digital-marketing-company-in-sri-lanka (main pillar, unchanged)
              |            |              |             |
   agency-sri-lanka   services     packages      agency-colombo
              |            |              |
   ---------------------------------------------------------
   Social hub /social-media-marketing-sri-lanka
       -> influencer, video production, product photography
   SEO hub /seo-sri-lanka
       -> content marketing, AI marketing
   Advertising hub /advertising-sri-lanka
       -> media buying (+ google-ads, programmatic, banners)
```
- Each new page: 1 link up to its hub, 3–5 links to sibling money pages, 2–3 links to matching guides/articles, and a WhatsApp CTA.
- Existing hubs only get an added "related services" block at the bottom (same safe method as before); body copy untouched.
- Matching existing articles (best-digital-marketing-agency, digital-marketing-cost, social media guides, video editing, graphic design) get one added contextual link before related articles.
- Header Industries panel and footer list the new pages.
- Anchors use the exact service phrase once, then natural variants; never the same anchor pointing to two URLs.

## AI and Google visibility on every page
- Answer-first opening paragraph, "who it's for", what's included, process steps, comparison table, checklist, 6–8 FAQs.
- Service + FAQ + Breadcrumb structured data, unique title/meta, self canonical on buzzconnect.lk, one H1.
- Static HTML fallback so Google and AI crawlers see the full text; add to sitemap and llms.txt.

## Technical details
- New entries in src/data/moneyServicePages.ts, extras in moneyPageExtras.ts, guides in moneyPageGuides.ts; social/advertising groups added to the shared internal-link data like seoInternalLinks.ts.
- Routes in App.tsx (eager), static generation via existing vite.config.ts parser, sitemap.xml + llms.txt entries; existing sitemap test already enforces every money page is listed.

## Needs your confirmation before publishing
- Do you offer influencer marketing, product photography, video production and media buying (and PR)? Pages for services you don't sell will be dropped.
