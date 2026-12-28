import { describe, expect, it } from "vitest";
import { socialMarketingServiceSchema } from "./socialMarketingPage";

describe("Social marketing offer pricing", () => {
  it("keeps monthly management fees at the confirmed monthly prices", () => {
    const offers = socialMarketingServiceSchema.hasOfferCatalog.itemListElement;
    const monthly = offers.filter(offer => "priceSpecification" in offer);
    expect(monthly.map(offer => offer.price)).toEqual(["50000", "95000", "180000"]);
    for (const offer of monthly) {
      expect(offer.priceCurrency).toBe("LKR");
      expect(offer).toMatchObject({ priceSpecification: { unitText: "MONTH" } });
    }
  });

  it("keeps short-term campaign bundles separate at the confirmed duration prices", () => {
    const offers = socialMarketingServiceSchema.hasOfferCatalog.itemListElement;
    const campaigns = offers.filter(offer => !("priceSpecification" in offer));
    expect(campaigns.map(offer => [offer.name, offer.price])).toEqual([
      ["1 Week promotional campaign", "20000"],
      ["2 Weeks promotional campaign", "35000"],
      ["3 Weeks promotional campaign", "75000"],
      ["4 Weeks promotional campaign", "100000"],
    ]);
  });
});