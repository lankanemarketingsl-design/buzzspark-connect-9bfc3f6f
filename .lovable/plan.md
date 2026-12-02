# Safe SEO + AI search plan for BuzzConnect

## What is safe and what we skip from the uploaded plan

Safe (we do these):
- Add new pages for topics you have no page for yet.
- Add more content, FAQs and links to existing SEO pages, without removing text that already ranks.
- Link all SEO pages together around the main SEO page (/seo-sri-lanka).
- Keep AI search crawlers allowed (already allowed in your robots file).

Skipped (not safe for you right now):
- Merging pages and redirecting 6 URLs (/seo-services-sri-lanka, /seo-agency-sri-lanka, /seo-consultant-sri-lanka, /seo-cost-sri-lanka, /best-seo-services-sri-lanka, /seo-investment-long-term-strategy-sri-lanka). Some already get Google impressions, and you asked not to delete or change URLs.
- Showing LKR prices on new pages. New pages say "Price on request" with a WhatsApp button.
- Fake reviews, invented case results or named specialists we cannot confirm.

## Semrush check (Sri Lanka, estimates)

| Search | Monthly searches | Difficulty |
|---|---|---|
| seo sri lanka / seo services / seo company / seo specialist sri lanka | about 720 each | Low (11–25) |
| seo packages sri lanka | 140 | Low |
| seo course sri lanka | 140 | Low |
| seo training sri lanka | 90 | Low |
| google business profile | 4,400 | High |
| seo audit, link building, ecommerce seo, technical seo, ai seo | 20–30 each | Low |
| answer engine optimization, generative engine optimization, local seo sri lanka | no data (unknown, not zero) | Unknown |

Your biggest wins are on pages you already have (720/month terms, low difficulty). New pages fill gaps and support those pages.

## New pages (14)

First batch — AI search and high-intent services:
1. /ai-seo-sri-lanka — AI SEO services
2. /answer-engine-optimization-sri-lanka — AEO (show up in AI answers)
3. /generative-engine-optimization-sri-lanka — GEO (ChatGPT, Gemini, Perplexity)
4. /ai-visibility-check — free check request: "Does AI recommend your business?" (WhatsApp)
5. /seo-audit-sri-lanka — SEO audit
6. /link-building-sri-lanka — link building
7. /google-business-profile-optimization-sri-lanka — Google Business Profile setup and optimisation

Second batch:
8. /local-seo-sri-lanka — local SEO
9. /technical-seo-sri-lanka — technical SEO
10. /seo-content-writing-sri-lanka — SEO content writing
11. /ecommerce-seo-sri-lanka — online store SEO
12. /hotel-seo-sri-lanka — hotel SEO

Third batch:
13. /seo-company-colombo — SEO company in Colombo
14. /seo-training-sri-lanka — SEO training / course (needs your confirmation that you offer training)

Each new page: answer-first opening, key takeaways, who it is for, what is included, comparison table, process steps, FAQs, "Price on request" WhatsApp button, and links to the main SEO page, packages, case studies and 2–3 related pages.

## Improvements to existing pages (no URL or text removal)

- /seo-sri-lanka: add a "All SEO services" section linking to every SEO page, plus new AI search section and FAQs.
- /seo-specialist-sri-lanka, /seo-services-sri-lanka, /seo-company and agency pages: add links to the new pages and extra FAQs answering Search Console questions.
- Guides (/how-seo-works, /seo-vs-paid-ads, /rank-number-one-google): add "Read more" links to the new pages.
- Header Industries menu and footer: add the new SEO pages.
- Homepage: one text link to /seo-sri-lanka.

## Work outside the site (you)

- Publish, then request indexing for each new page in Search Console.
- Keep the same business name, phone and address on Google Business Profile, Facebook, LinkedIn and directories (Clutch, GoodFirms).
- Ask happy clients for Google reviews.

## Technical details

- Reuse the existing MoneyServicePage template and src/data/moneyServicePages.ts, moneyPageExtras.ts and moneyPageGuides.ts so static HTML, canonicals, Service/FAQ/Breadcrumb schema and sitemap entries are generated the same way.
- Add routes eagerly in App.tsx, sitemap.xml and llms.txt entries; every internal link must point to an existing route.
- No redirects, no deletions, no changes to existing titles or H1s.
