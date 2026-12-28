# Homepage opening text refinement

## Goal
Make the opening easier for customers to understand while preserving its service focus and existing search metadata. This is a relatively low-risk content refinement, not a promise of better or unchanged rankings.

## Exact wording

Main title, using the page’s single H1:

**Email, SMS, WhatsApp & Social Media Marketing Company in Sri Lanka**

Separate bold line, smaller than the title:

**Reach 1,000,000+ contacts across our channels in as little as 24 hours.**

Description:

Buzz Connect runs fast, short-term campaigns that put your offer in front of the right people. We combine email marketing, SMS marketing, WhatsApp marketing and social media marketing in Sri Lanka with Findit.lk to extend your reach. Trusted by 1,500+ clients since 2014.

## Scope
- Replace only the main title, reach line and description in the homepage opening.
- Keep the existing small “No.1 Short-Term Marketing Company in Sri Lanka” label unchanged; it remains the owner’s positioning claim, not an independently verified market ranking.
- Keep the visual, statistics, channel pills, buttons and service-browsing links unchanged.
- Preserve the homepage URL, browser title, search description, canonical and structured data.
- Retain the navy, teal and orange styling. Make the service title the largest text and the reach benefit visibly subordinate.

## Claim handling
The owner confirmed that the 1,000,000+ figure represents verified unique people. This is an owner-confirmed statement; no independent audience evidence has been reviewed. Preserve the requested word “contacts” and the qualified timing “in as little as,” without adding guaranteed delivery, readership or results claims. Keep supporting audience and timing evidence available for the business’s claim.

## Technical details
- Update `src/components/home/HeroSection.tsx` with one H1 and a separate bold paragraph for the reach line.
- Adjust only the relevant homepage typography rules in `src/components/home/homepage.css` to fit the new hierarchy; retain existing semantic colours.
- Ensure the existing static homepage renderer includes the new text, with one H1 in the search-readable output.

## Verification
- Check the opening at desktop, tablet and mobile widths for wrapping, hierarchy and horizontal overflow.
- Confirm the exact text, one H1, unchanged browser title and search description, and existing service/button destinations.
- Confirm the new text appears in static search-readable homepage content.
- Resolve any reported build errors before completing the change.

## After publishing
Compare homepage query-level impressions, clicks and positions in Search Console after Google recrawls it. Judge customer clarity separately from rankings; neither ranking gains nor improved enquiries can be confirmed before measurement.
