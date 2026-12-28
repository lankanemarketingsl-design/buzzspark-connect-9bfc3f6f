# Homepage short-term marketing positioning

## Goal
Highlight short-term marketing without replacing the homepage’s existing SEO headline or substantially changing its design.

## Proposed wording
Replace the existing small label above the headline with:

**No.1 Short-Term Marketing Company in Sri Lanka**

Replace only the label currently reading “No.1 Multi-Channel Marketing in Sri Lanka”. Do not add another supporting line or remove any other hero content.

The requested wording is the owner's brand positioning, not an independently verified market ranking. Over 600 customers alone does not substantiate first place. The owner has been advised of this distinction; the wording is not a Google ranking guarantee.

## Scope
- Preserve the current H1 exactly and retain exactly one H1.
- Preserve the homepage title, meta description, canonical address and all existing URLs.
- Keep the current label’s colours and appearance; allow its text to wrap naturally on small screens if needed.
- Leave buttons, campaign links, illustrations, service cards and other existing statistics unchanged.
- Make no wider SEO or content changes.

## Technical details
- Change only the positioning text in `src/components/home/HeroSection.tsx`, with a minimal styling adjustment only if the added line needs it.
- Use ordinary text for the label, not another H1.
- Confirm the existing static rendering includes the updated visible text.

## Verification
- Check the homepage at the user’s 603px width and on desktop and mobile: label fully readable and no horizontal overflow.
- Confirm the H1 and homepage metadata remain unchanged.
- Check the latest build results before reporting completion.

## SEO expectation
This is a limited positioning change, not a guarantee of unchanged or improved rankings. It preserves the principal headline, metadata and all other hero information while changing the existing label's service positioning.
