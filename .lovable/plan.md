# Homepage short-term marketing positioning

## Goal
Highlight short-term marketing without replacing the homepage’s existing SEO headline or substantially changing its design.

## Proposed wording
Replace the existing small label above the headline with:

**Short-Term Marketing Campaigns in Sri Lanka**

Add a compact supporting line near the label:

**Trusted by over 600 customers. One campaign. Multiple channels.**

The customer count comes from the owner. It does not establish an independently verified number-one market position, so do not add the requested new “No.1 Short-Term Marketing Company” claim.

## Scope
- Preserve the current H1 exactly and retain exactly one H1.
- Preserve the homepage title, meta description, canonical address and all existing URLs.
- Keep the current label’s colours and appearance; allow the supporting line to wrap naturally on small screens.
- Leave buttons, campaign links, illustrations, service cards and other existing statistics unchanged.
- Make no wider SEO or content changes.

## Technical details
- Change only the positioning text in `src/components/home/HeroSection.tsx`, with a minimal styling adjustment only if the added line needs it.
- Use ordinary text for the label and supporting line, not another H1.
- Confirm the existing static rendering includes the updated visible text.

## Verification
- Check the homepage at the user’s 603px width and on desktop and mobile: label visible, supporting line readable and no horizontal overflow.
- Confirm the H1 and homepage metadata remain unchanged.
- Check the latest build results before reporting completion.

## SEO expectation
This is a limited positioning change, not a guarantee of unchanged or improved rankings. It preserves the principal headline and metadata while adding a relevant service description and an owner-supplied trust signal.
