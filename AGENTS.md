# Architecture rules

- Import route pages eagerly to preserve the existing Vite SPA navigation pattern.
- Keep tuition package prices, inclusions, FAQs, structured data and WhatsApp link construction in one shared data module so browser and static search metadata use the same values.
- Keep tuition audience-journey visuals in a dedicated tuition component and package eligibility in shared package data so presentation never invents reach totals or duplicates inclusion rules.
- Generate standalone tuition search HTML through the existing static-route SEO plugin, with a self-referencing canonical and shared Service/FAQ schemas, to preserve flat-file hosting compatibility.
- Use project asset pointers for uploaded media and direct imports for generated page images so media follows the existing hosting flow.
- Keep Brand Blast industry route mappings and additional industry content in the shared industry registry; browser pages, hub links and static HTML generation consume it to prevent missing campaign URLs.
- Brand Blast industry canonicals and service schema reference the published host consistently; keep static fallback content inside the React root so it does not leave a duplicate H1 after rendering.
- Derive expanded industry campaign planning details from the hub picker through a shared editorial adapter consumed by browser pages and static SEO generation; this preserves relevant examples without duplicating unverified performance claims.
- Keep uploaded logo asset resolution independent of the canonical domain so SEO domain changes do not break hosted images.
- Gate Meta Pixel initialization and route PageViews through the shared consent adapter; exclude private/sensitive routes and URL parameters, disable automatic collection, and revoke on withdrawal to prevent unauthorized sends.
- Open the shared analytics/advertising settings only from the footer, never automatically; preserve the deduplicated consent-gated head Pixel entry and SPA tracker so removing the banner grants no permission.
- Show unsubscribe confirmation only after a successful saved request, never from hidden-field heuristics; refresh the admin opt-out list on focus and periodically so submissions do not appear missing.
- Share the admin unsubscribe bell across admin pages; count persisted new requests with admin-scoped reads and visibility-aware polling, without changing request status when notifications are opened.
- Keep privacy policy content and unsubscribe email construction shared between public pages and static HTML; place the complete policy fallback inside React's root to prevent duplicate policy text and H1s.
- Store campaign opt-in requests separately from opt-outs and sales leads with explicit channel consent and recorded notice evidence; admin review never automatically enrolls contacts or removes suppression records.
- Money-keyword service pages (web dev, SEO, SMS, social companies) live in src/data/moneyServicePages.ts with one MoneyServicePage template; vite.config.ts parses the same file for static SEO, and hub pages only append MoneyHubLinks so ranking content stays unchanged.
- Header Industries panel and footer list money service pages from moneyServicePages; articles link to them via MoneyArticleLink placed before RelatedArticles, so links stay additive and in sync.
- Extra editorial content for money pages (takeaways, comparisons, checklists, extra FAQs, guide links) lives in src/data/moneyPageExtras.ts so the static SEO parser format of moneyServicePages.ts stays untouched.
