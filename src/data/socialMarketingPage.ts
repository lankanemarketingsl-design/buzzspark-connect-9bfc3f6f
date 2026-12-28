import { socialCampaignPackages, socialManagementPlans } from "./socialPackages";

export const SOCIAL_MARKETING_PATH = "/social-media-marketing-sri-lanka";
export const SOCIAL_MARKETING_URL = `https://buzzconnect.lk${SOCIAL_MARKETING_PATH}`;

export const socialMarketingFaqs = [
  { q: "What is social media marketing in Sri Lanka?", a: "Social media marketing is the coordinated use of strategy, content, community activity and paid advertising to reach Sri Lankan audiences and support a defined business objective. It can build awareness, traffic, enquiries, leads, bookings, applications or sales depending on the campaign." },
  { q: "How much does social media marketing cost in Sri Lanka?", a: "BuzzConnect monthly social media management starts from LKR 50,000 per month, with advertising media spend separate. Short-term promotional campaigns start from LKR 20,000 for one week. These are different offers: compare the duration, content and included promotion before choosing." },
  { q: "How much does a social media marketing agency charge?", a: "Agency charges vary with the work involved rather than one universal rate. Ask for a written scope showing strategy, content, ad management, reporting and any exclusions, then compare the agency fee separately from the amount paid to the advertising platform." },
  { q: "What is included in social media marketing?", a: "A scope may include strategy, content planning, creative production, page management, paid campaign setup, targeting, optimisation, lead-generation flows and reporting. Exact deliverables depend on the selected package and are confirmed before work starts." },
  { q: "What is the difference between social media marketing and social media advertising?", a: "Social media marketing is the wider system, including strategy, content, organic presence, community activity, advertising and measurement. Social media advertising is the paid part used to target and scale campaign delivery." },
  { q: "Which social media platform is best for a business in Sri Lanka?", a: "There is no single best platform for every business. Facebook may suit broad local reach, Instagram visual discovery, TikTok short-form discovery and LinkedIn professional audiences; the right choice depends on your customer, objective, offer, creative and budget." },
  { q: "How much should I spend on Facebook advertising?", a: "The appropriate media budget depends on audience size, geography, objective, competition, campaign length and required lead volume. BuzzConnect recommends separating the media budget from the agency fee and setting it only after the campaign objective and audience are clear." },
  { q: "Can social media marketing generate leads?", a: "Yes. Social campaigns can generate leads when the audience, offer, creative, call to action, capture method and follow-up process work together. Lead quality and response speed matter as much as the number of forms or messages received." },
  { q: "How long does social media marketing take to produce results?", a: "Paid campaigns can begin producing delivery and response data soon after launch, while brand building and organic audience development usually require sustained work. The practical timeline depends on the objective, budget, offer, audience and quality of the conversion path." },
  { q: "Can BuzzConnect manage Facebook and Instagram advertising?", a: "Yes. BuzzConnect can plan, set up, manage and report on Facebook and Instagram campaigns within the agreed scope, including audience targeting, creative coordination, lead generation and optimisation." },
  { q: "Does the LKR 50,000 starting price include advertising spend?", a: "No. LKR 50,000 per month is the Starter Management agency fee. Advertising media spend paid to platforms is separate. Short-term campaign bundles have their own listed inclusions; check the package and written proposal rather than assuming they use the same cost structure." },
  { q: "What industries does BuzzConnect work with?", a: "BuzzConnect develops campaigns for sectors including hospitality, food, real estate, education, finance, healthcare, retail, fashion, automotive, events, construction, professional services, recruitment, fitness and technology. The strategy changes by audience and objective." },
  { q: "How do I start a social media marketing campaign?", a: "Start by sharing your business, offer, target customer, objective, preferred geography and available budget. BuzzConnect can then recommend a suitable platform mix, campaign structure, deliverables and measurement plan." },
  { q: "Is monthly social media management the same as a short-term campaign?", a: "No. Monthly management maintains an ongoing presence through a content calendar, publishing, advertising management and reporting. A short-term campaign promotes one offer, event or launch over a defined period. Choose based on whether you need consistent brand activity or a time-limited promotion." },
  { q: "What does the Starter social media management plan include?", a: "The LKR 50,000 per month Starter Management plan includes 8 designed posts, a content calendar and captions, Facebook and Instagram page management, a monthly boosted campaign with ad spend separate, a Findit.lk Facebook page post and a monthly performance report." },
  { q: "How should I measure social media marketing performance?", a: "Agree the business objective before launch. Track qualified enquiries, bookings or sales where measurable alongside reach, clicks and lead cost. Record the dates, platform spend and lead definition. Platform-attributed conversions are not automatically confirmed sales; reconcile them with your own follow-up records." },
];

export const socialMarketingServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SOCIAL_MARKETING_URL}#service`,
  name: "Social Media Marketing Sri Lanka",
  serviceType: "Social media strategy, content, management and advertising",
  url: SOCIAL_MARKETING_URL,
  provider: { "@type": "Organization", "@id": "https://buzzconnect.lk/#organization", name: "Buzz Connect", url: "https://buzzconnect.lk" },
  areaServed: { "@type": "Country", name: "Sri Lanka" },
  description: "Social media strategy, content, paid advertising, lead generation, campaign management and reporting for Sri Lankan businesses. Monthly management and short-term promotional campaigns are separate offers.",
  hasOfferCatalog: {
    "@type": "OfferCatalog", name: "Social media management and campaign options",
    itemListElement: [
      ...socialManagementPlans.map((plan) => ({
        "@type": "Offer", name: plan.name, url: "https://buzzconnect.lk/social-media-packages-sri-lanka",
        priceCurrency: "LKR", price: plan.price.replace(/[^0-9]/g, ""),
        priceSpecification: { "@type": "UnitPriceSpecification", priceCurrency: "LKR", price: plan.price.replace(/[^0-9]/g, ""), unitText: "MONTH" },
        description: `${plan.features.join("; ")}. Monthly agency fee; advertising media spend is separate.`,
      })),
      ...socialCampaignPackages.map((plan) => ({
        "@type": "Offer", name: `${plan.name} promotional campaign`, url: "https://buzzconnect.lk/social-media-packages-sri-lanka",
        priceCurrency: "LKR", price: plan.price.replace(/[^0-9]/g, ""),
        description: `Short-term campaign bundle: ${plan.features.join("; ")}. See the written proposal for included promotion and exclusions.`,
      })),
    ],
  },
};

export const socialMarketingFaqSchema = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: socialMarketingFaqs.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })),
};
export const socialMarketingSchemas = [socialMarketingServiceSchema, socialMarketingFaqSchema];
