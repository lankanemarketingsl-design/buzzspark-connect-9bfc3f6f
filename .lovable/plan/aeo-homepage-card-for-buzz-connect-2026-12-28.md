# AEO homepage card for Buzz Connect

## Goal
Add a clear, reference-inspired AEO service card to the homepage so customers can discover the existing answer-engine optimisation service without changing the approved opening text or customer-logo display.

## Confirmed findings
- The homepage services section uses illustrated cards, including a dedicated SEO Services card.
- The existing `/answer-engine-optimization-sri-lanka` page is registered and describes question research, answer-focused rewrites, featured-snippet targeting and reporting.
- Existing AI SEO, GEO and AI Visibility Check pages also cover audits, citations, business facts and monitoring. New overlapping service pages are not needed for this card.
- Semrush's Sri Lankan data is sparse: “ai seo” is estimated at 20 searches per month, while most specific AEO service phrases have no reported local volume. This does not establish zero demand or easy rankings.

## Homepage change
1. Add an **Answer Engine Optimization (AEO)** card immediately after SEO Services in the existing services grid.
2. Match the current navy/teal styling, typography, rounded card treatment and illustrated previews. Keep Brand Blast 360 the primary featured product.
3. Use concise proposed copy:
   - Purpose: **Make your business information clearer for AI search.**
   - Description: **Improve your service pages with clear answers and accurate business information for search engines and AI assistants.**
   - Inclusions: **Customer-question research**, **Answer-focused content**, **Business-information consistency**, **AI visibility checks**.
   - Link: **Explore Answer Engine Optimization** → `/answer-engine-optimization-sri-lanka`.
4. Add an illustrative question-and-answer preview, clearly labelled **Illustrative example—not a live AI result**. Do not show invented rankings, citations, scores or performance figures.
5. Do not show a price or promise AI recommendations.

## Preserve
- All approved opening wording, the single H1, homepage title and search description.
- The exact existing three-row scrolling customer-logo presentation.
- Current section order, service cards, package prices, contact behaviour and tracking.
- Existing AEO/GEO URLs and page titles; no new service pages, redirects or broad service-content rewrite in this change.

## Technical details
- Extend the existing service data, display order, use-case mapping and illustration selection in `src/components/home/ServicesSection.tsx`.
- Add only the card-specific styles needed in `src/components/home/homepage.css`.
- Reuse the existing internal navigation pattern and decorative illustration accessibility treatment.
- Check the homepage's generated static HTML for the card text and destination, using the existing rendering flow rather than changing the SEO architecture.

## Verification
- Check desktop, tablet and mobile layouts for readable text, balanced cards and no horizontal overflow.
- Click the new card's link and confirm it opens the existing AEO page.
- Confirm one homepage H1, unchanged title/description and unchanged logo markup/scrolling treatment.
- Confirm the card and link appear in generated homepage HTML.
- Review build checks and run relevant existing tests before completion.

## Optional later work
Make the detailed AI audit and recurring monitoring deliverables clearer on the existing AEO/GEO pages. This needs a separate scope decision and is not included in the homepage-card change.

## Publication
Save and verify the changes without publishing automatically.
