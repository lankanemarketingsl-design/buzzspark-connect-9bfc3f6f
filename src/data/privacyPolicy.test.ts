import { describe, expect, it } from "vitest";
import { privacyPolicyContent, privacyPolicyStaticHtml, UNSUBSCRIBE_REMOVAL_DAYS, unsubscribeMailto } from "./privacyPolicy";

describe("unsubscribe policy", () => {
  it("allows seven days to remove contacts from sending lists", () => {
    expect(UNSUBSCRIBE_REMOVAL_DAYS).toBe(7);
  });
  it("routes email removal requests to the dedicated inbox with the requested sample", () => {
    const link = new URL(unsubscribeMailto);
    expect(link.pathname).toBe("buzzunsubscribe@gmail.com");
    expect(link.searchParams.get("subject")).toBe("Please unsubscribe me");
    expect(link.searchParams.get("body")).toBe("Hi Buzz Connect,\n\nPlease remove me from your messages.\n\nEmail: \nMobile: \nPlease stop: Email / SMS / WhatsApp / All messages\n\nThank you.");
  });
});

describe("formal privacy notice", () => {
  it("uses the supplied effective date and controller details", () => {
    expect(privacyPolicyContent.intro).toContain("Effective 1 January 2027");
    expect(privacyPolicyContent.intro).toContain("Digipromo (Pvt) Ltd");
    expect(privacyPolicyContent.sections).toHaveLength(17);
  });
  it("keeps the complete notice and required website disclosures in static HTML", () => {
    const html = privacyPolicyStaticHtml();
    expect(html.match(/<h1>/g)).toHaveLength(1);
    expect(html).toContain("17. CONTACT DETAILS AND COMPLAINTS");
    expect(html).toContain("Lovable collects this data for us");
    expect(html).toContain("strictly necessary cookie");
    expect(html).toContain('id="advertising-choices"');
    expect(html).toContain("buzzconnect.lk/unsubscribe");
  });
});
