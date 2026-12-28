/**
 * Extra in-page links from the December 2026 SEO plan: one wording per destination,
 * listed by destination so each main page's supporting links are easy to see.
 */
export interface GuideLink {
  before: string;
  anchor: string;
  to: string;
}

const targets: { to: string; anchor: string; before: string; from: string[] }[] = [
  {
    to: "/seo-cost-sri-lanka",
    anchor: "SEO packages and prices in Sri Lanka",
    before: "Planning a search budget? Compare",
    from: ["/", "/digital-marketing-cost-sri-lanka", "/digital-marketing-packages-sri-lanka", "/best-seo-company-sri-lanka", "/best-seo-services-sri-lanka", "/how-seo-works-sri-lanka"],
  },
  {
    to: "/advertising-agencies-sri-lanka",
    anchor: "advertising agencies in Sri Lanka",
    before: "Comparing partners? Read about",
    from: ["/", "/advertising-sri-lanka", "/digital-marketing-company-in-sri-lanka", "/best-advertising-company-sri-lanka", "/types-of-advertising-sri-lanka"],
  },
  {
    to: "/digital-marketing-cost-sri-lanka",
    anchor: "digital marketing cost in Sri Lanka",
    before: "Before you ask for quotes, check",
    from: ["/", "/digital-marketing-company-in-sri-lanka", "/digital-marketing-companies-sri-lanka", "/how-to-choose-digital-marketing-agency-sri-lanka", "/advertising-cost-sri-lanka"],
  },
  {
    to: "/google-ads-sri-lanka-cost-guide",
    anchor: "Google Ads cost in Sri Lanka",
    before: "Thinking about search ads? See",
    from: ["/advertising-cost-sri-lanka", "/seo-vs-paid-ads-sri-lanka", "/meta-ads-agency-sri-lanka", "/media-buying-sri-lanka", "/online-advertising-sri-lanka"],
  },
  {
    to: "/logo-design-sri-lanka",
    anchor: "logo design Sri Lanka",
    before: "Starting your brand? Look at",
    from: ["/", "/brochure-design-sri-lanka", "/business-card-design-sri-lanka", "/company-profile-design-sri-lanka", "/website-design-sri-lanka"],
  },
  {
    to: "/tiktok-marketing-sri-lanka",
    anchor: "TikTok marketing in Sri Lanka",
    before: "Reaching a younger audience? Explore",
    from: ["/", "/advertising-sri-lanka", "/types-of-advertising-sri-lanka", "/digital-marketing-cost-sri-lanka"],
  },
  {
    to: "/video-editing-sri-lanka",
    anchor: "video editing services",
    before: "Have raw footage? See our",
    from: ["/social-media-content-creation-sri-lanka", "/tiktok-marketing-sri-lanka", "/instagram-marketing-sri-lanka", "/content-marketing-sri-lanka"],
  },
  {
    to: "/photo-editing-sri-lanka",
    anchor: "photo editing services",
    before: "Need cleaner product or post images? See our",
    from: ["/ecommerce-website-development-sri-lanka", "/social-media-content-creation-sri-lanka", "/menu-card-design-sri-lanka", "/e-flyer-design-sri-lanka"],
  },
  {
    to: "/types-of-advertising-sri-lanka",
    anchor: "types of advertising",
    before: "Not sure which channel fits? Compare the",
    from: ["/advertising-sri-lanka", "/advertising-cost-sri-lanka", "/online-advertising-sri-lanka"],
  },
  {
    to: "/best-hotel-marketing-agency-sri-lanka",
    anchor: "hotel marketing agency",
    before: "Running a hotel? Read how to judge a",
    from: ["/hotel-marketing-sri-lanka", "/brand-blast-360/hotels", "/hotel-seo-sri-lanka"],
  },
  {
    to: "/social-media-marketing-sri-lanka",
    anchor: "social media marketing Sri Lanka",
    before: "See the full service on our main page for",
    from: ["/social-media-agency-sri-lanka", "/social-media-management-sri-lanka", "/social-media-advertising-sri-lanka", "/social-media-campaigns-sri-lanka", "/social-media-marketing-companies-sri-lanka"],
  },
  {
    to: "/social-media-packages-sri-lanka",
    anchor: "social media marketing packages",
    before: "Ready to budget? Compare our",
    from: ["/social-media-campaigns-sri-lanka", "/social-media-marketing-cost-sri-lanka"],
  },
  {
    to: "/website-design-sri-lanka",
    anchor: "web design in Sri Lanka",
    before: "For the design side of your project, see",
    from: ["/web-development-company-sri-lanka", "/web-design-packages-sri-lanka", "/web-design-colombo", "/website-cost-sri-lanka", "/ecommerce-website-development-sri-lanka"],
  },
  {
    to: "/seo-sri-lanka",
    anchor: "SEO company in Sri Lanka",
    before: "For ongoing work, meet our",
    from: ["/best-seo-company-sri-lanka", "/best-seo-services-sri-lanka", "/seo-consultant-sri-lanka", "/seo-specialist-sri-lanka"],
  },
];

export const priorityTargets = targets;

export const guideLinksFor = (route: string): GuideLink[] =>
  targets.filter((t) => t.to !== route && t.from.includes(route)).map(({ before, anchor, to }) => ({ before, anchor, to }));
