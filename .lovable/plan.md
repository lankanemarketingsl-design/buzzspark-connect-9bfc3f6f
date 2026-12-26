# Buzz Connect homepage: polished-reference refresh

## Goal

Refresh the homepage using the uploaded `buzzconnect-homepage_6.html` as a visual reference. Follow its layouts and navy, teal and orange colours, improving spacing, illustrations and mobile presentation without making the brand look completely different.

This is a homepage presentation change, not a content rewrite, search-ranking campaign or replacement of the entire website.

## Confirmed starting point

- The homepage assembles separate opening, services, industries, introduction, Findit.lk, awareness, client-logo, testimonial, comparison, FAQ and contact sections.
- The service section currently uses five highlighted cards and a uniform grid for the other services. The reference instead gives different services distinctive illustrated layouts.
- The header and footer are shared across public pages. Leave them unchanged to keep this refresh confined to the homepage.
- The contact form currently opens a pre-filled WhatsApp message. Preserve its validation, recipient and message construction.
- The reference contains additional copy, prices, testimonials and claims. Treat those as reference material, not automatically approved replacements for existing website content.

## Design and implementation order

### 1. Establish the visual system

- Keep Space Grotesk headings and DM Sans body text.
- Use the existing navy, teal and orange palette, adding only homepage-scoped surface tokens if needed.
- Establish consistent rounded corners, softer shadows, clearer contrast and a balanced content width.
- Keep a compact agency feel, but give headings, illustrations and buttons enough breathing room.
- Use light and navy section transitions rather than adding decoration to every block.

### 2. Polish the opening section

- Keep the current headline wording, supporting copy, campaign button and consultation destination.
- Improve line breaks and type hierarchy so the main message reads clearly instead of becoming one dense block.
- Arrange the message beside the audience-distribution illustration on desktop, with deliberate stacking on mobile.
- Keep the familiar gradient and subtle grid background; do not introduce a new full-width photograph or video.
- Give the audience illustration cleaner spacing, stronger labels and legible channel colours. Preserve its existing figures and do not present a new audience total or make additional delivery promises.
- Present the four existing business statistics in a neat, consistent strip.
- Add useful service shortcuts only to existing destinations, with clear links rather than decorative controls that appear clickable.

### 3. Redesign the service cards using the reference

- Place email, SMS and WhatsApp in three distinct illustrated cards, using inbox and message motifs.
- Give Brand Blast 360 and Multi Channel Marketing wider campaign cards that stand out without obscuring other services.
- Use a larger social media card with recognisable platform treatments, plus complementary SEO, website and graphic-design cards.
- Present lead generation, web advertising and programmatic advertising in a clean supporting row.
- Preserve all existing service descriptions, inclusions, prices and destinations; do not copy new claims from the HTML.
- Use lightweight CSS/SVG illustrations, not screenshots of fabricated results. Any search or ranking illustration must clearly be illustrative, not evidence of a client outcome.

### 4. Improve the supporting sections

- Restyle industries as a cleaner icon-and-text list with obvious links and generous tap areas.
- Coordinate the introduction, Findit.lk benefit panel and four-step process visually, preserving their content.
- Refine the brand-awareness block with a simple visual flow showing repeated exposure across channels.
- Present existing client logos in a tidy, readable grid using current assets. Keep Cinnamon excluded.
- Restyle existing testimonials only; do not import the reference's anonymous quotes or invent client feedback.
- Make the comparison and reasons-to-choose-us sections feel like one coordinated design, without changing their claims.
- Use an expandable FAQ layout with readable answers. Preserve the existing questions and answers rather than importing the reference's expanded pricing and performance claims.
- Keep the existing campaign call-to-action, giving it a visually deliberate position near the final contact section.

### 5. Make contacting Buzz Connect easier

- Place the contact information beside a bright, clearly separated form, following the reference's layout.
- Add persistent visible labels so field names remain readable after typing.
- Keep required-field checks, WhatsApp routing, message text, call links and email links unchanged.
- Preserve existing inquiry capture and tracking integrations; do not substitute the standalone HTML's submission script.

### 6. Mobile, keyboard and motion refinement

- Stack service cards and illustrations naturally on narrow screens, without horizontal page overflow.
- Keep buttons comfortable to tap, text readable and decorative graphics from covering content.
- Make FAQ controls and service links keyboard accessible with visible focus states.
- Use subtle motion only, honour reduced-motion preferences and avoid repeated animations that distract from reading.

## Guardrails

- Keep every existing URL, homepage title, meta description, canonical and search-related data unchanged.
- Preserve one H1 and the established heading hierarchy.
- Retain existing service links and page content; do not delete pages or add new service routes.
- Keep prices and audience figures unchanged. Do not copy the reference's aggregate reach, launch-time, ranking or market-leadership claims as new facts.
- Do not alter tracking consent, Google tags, Meta Pixel, admin tracking, privacy controls or subscription flows.
- Do not change the shared header or footer, database or authentication.
- Do not claim the visual refresh guarantees rankings or removes all SEO risk.

## Technical details

- Implement within the existing Vite/React homepage structure and eager imports.
- Before editing a home section, check whether other pages reuse it. If so, isolate the refreshed appearance behind a homepage-specific variant rather than changing those pages.
- Use existing semantic colour tokens and shared UI controls; scope new styles to this homepage instead of changing global defaults.
- Keep existing uploaded logo asset resolution and image loading paths intact.
- Preserve the production HTML generator and its recognised homepage metadata shape. Check generated homepage HTML for unchanged title/canonical and retained crawlable content.
- Keep the existing contact handler and tracking hooks intact; changes to the form are labels and appearance only.

## Verification before completion

- Check the homepage in the running browser at 1280 × 1800 and at narrow mobile widths, including approximately the user's 603px preview width and a 390px phone width.
- Review the opening section, every card grouping, industries, logos, FAQs and contact form visually.
- Verify one H1, preserved metadata, existing service destinations and no horizontal page overflow.
- Exercise FAQ open/close and keyboard focus; verify contact validation and the pre-filled WhatsApp destination by intercepting the outgoing launch without sending a real inquiry.
- Verify shared header/footer behaviour and sample non-home pages remain unchanged.
- Read the latest platform build checks and run relevant existing tests. Add rule tests only if a user-facing rule actually changes, which this plan does not require.
- Check generated homepage HTML separately from the browser view so the visual work does not accidentally alter the initial search content.

## Result

A familiar Buzz Connect homepage with the reference's more distinctive service layouts, stronger visual rhythm and cleaner mobile experience, while keeping existing content, search settings and contact behaviour intact.
