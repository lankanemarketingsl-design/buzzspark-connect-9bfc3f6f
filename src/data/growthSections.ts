/**
 * Added sections for the main pages in the December 2026 SEO plan.
 * Only facts already published on this site, or linked to their official source.
 * Prices come from the shared package files so they cannot drift.
 */
import { seoPackages } from "./seoPackages";
import { designPackages } from "./designPackages";
import { EXTRA_WEEK_PRICE, socialCampaignPackages, socialManagementPlans } from "./socialPackages";

export interface GrowthLink {
  label: string;
  to: string;
}

export interface GrowthSectionData {
  heading: string;
  intro: string;
  table?: { head: string[]; rows: { cells: string[]; link?: GrowthLink }[] };
  blocks?: { title: string; body: string; link?: GrowthLink }[];
  faqs?: { q: string; a: string }[];
  source?: { label: string; url: string };
  /** Rendered inside the page itself, so the shared bottom slot skips it. */
  inline?: boolean;
}

const feature = (features: string[], pattern: RegExp) => features.find((f) => pattern.test(f));
const seoRow = (label: string, pattern: RegExp) => ({
  cells: [
    label,
    ...seoPackages.map((p) => {
      const match = feature(p.features, pattern);
      if (!match) return "—";
      return /^\d+/.exec(match)?.[0] ?? "Included";
    }),
  ],
});
const seoPrice = (p: (typeof seoPackages)[number]) =>
  `${p.price.replace("/-", "")}${p.period ? ` ${p.period}` : ""}`;

export const growthSections: Record<string, GrowthSectionData> = {
  "/seo-cost-sri-lanka": {
    inline: true,
    heading: "SEO Packages in Sri Lanka: What Each Level Includes",
    intro:
      "Buzz Connect publishes three SEO packages. Starter covers keyword research and a website audit. Growth and Premium are monthly work on agreed keywords and pages.",
    table: {
      head: ["What you get", ...seoPackages.map((p) => `${p.name}: ${seoPrice(p)}`)],
      rows: [
        seoRow("Keyword research", /Keyword Research/),
        seoRow("Website audit", /Website audit/),
        seoRow("Keywords targeted", /\d Keywords/),
        seoRow("Pages (URLs) optimised", /URL Optimi/),
        seoRow("Title and meta information", /Meta Information/),
        seoRow("CTA based development", /CTA/),
        seoRow("Monthly monitoring", /Monthly Monitoring/),
        seoRow("Reputed and relevant backlinks", /Backlinks/),
        seoRow("Recommendations", /Recommendations/),
        seoRow("Priority support", /Priority Support/),
      ],
    },
    blocks: [
      { title: "Choose Starter", body: "You want to know what is wrong with your website and which searches matter before paying for ongoing work." },
      { title: "Choose Growth", body: "You have one main service and a few searches you want to work on month by month." },
      { title: "Choose Premium", body: "You have several services or pages competing for attention and want priority support." },
    ],
    faqs: [
      { q: "What is included in an SEO package in Sri Lanka?", a: "Ours include keyword research and a website audit. The monthly packages add keyword targets, page optimisation, title and meta updates, monitoring, backlinks and recommendations, as shown in the table." },
      { q: "Is the price of advertising included?", a: "These packages list SEO work only. Money spent on Google Ads is a separate cost." },
      { q: "Can a package guarantee first place on Google?", a: "No. Rankings depend on Google and on competing websites. Ask any provider what work will be done each month and how progress will be reported." },
    ],
  },

  "/seo-sri-lanka": {
    inline: true,
    heading: "SEO Company in Sri Lanka: Which SEO Service Do You Need?",
    intro:
      "In short: Buzz Connect is a Colombo-based team that handles keyword research, website fixes, content and links for Sri Lankan businesses. Start with the problem you have now.",
    table: {
      head: ["Your situation", "Start with"],
      rows: [
        { cells: ["Your website does not show up and you do not know why", "SEO audit"], link: { label: "SEO audit", to: "/seo-audit-sri-lanka" } },
        { cells: ["Customers search for businesses near them", "Local SEO"], link: { label: "Local SEO", to: "/local-seo-sri-lanka" } },
        { cells: ["You sell products online", "Ecommerce SEO"], link: { label: "Ecommerce SEO", to: "/ecommerce-seo-sri-lanka" } },
        { cells: ["You run a hotel or guest house", "Hotel SEO"], link: { label: "Hotel SEO", to: "/hotel-seo-sri-lanka" } },
        { cells: ["You want to be mentioned in AI answers", "AI SEO"], link: { label: "AI SEO", to: "/ai-seo-sri-lanka" } },
        { cells: ["You want monthly work at a set price", "SEO packages and prices"], link: { label: "SEO packages and prices", to: "/seo-cost-sri-lanka" } },
      ],
    },
  },

  "/seo-consultant-sri-lanka": {
    heading: "What an SEO Consultant Does for a Sri Lankan Business",
    intro: "A consultant advises and sets direction. That suits a business whose own staff or web developer can carry out the changes.",
    blocks: [
      { title: "Review", body: "Looks at your website, current searches and competitors, and says what matters most." },
      { title: "Plan", body: "Writes a priority list your team can act on, with the reason for each item." },
      { title: "Check", body: "Reviews finished changes and reads the Search Console results with you." },
    ],
  },

  "/seo-specialist-sri-lanka": {
    heading: "What an SEO Specialist Works On Each Month",
    intro: "A specialist does the hands-on work. That suits a business without anyone in-house to make the changes.",
    blocks: [
      { title: "On the page", body: "Titles, headings, page text and links between your pages.", link: { label: "SEO content writing", to: "/seo-content-writing-sri-lanka" } },
      { title: "Behind the page", body: "Crawling, indexing, speed and errors that stop a page being found.", link: { label: "Technical SEO", to: "/technical-seo-sri-lanka" } },
      { title: "Outside your website", body: "Relevant mentions and links from other websites.", link: { label: "Link building", to: "/link-building-sri-lanka" } },
    ],
  },

  "/best-seo-company-sri-lanka": {
    heading: "Questions to Ask Before You Hire an SEO Company",
    intro: "Use these questions on every provider you speak to, including us. Clear answers in writing make quotes easy to compare.",
    blocks: [
      { title: "What will you do in the first month?", body: "Expect an audit, a keyword list and a list of fixes, not only a promise of rankings." },
      { title: "Who writes the content and builds the links?", body: "Ask to see the kind of pages they write and the kind of websites they seek links from." },
      { title: "How will I see progress?", body: "You should be able to check clicks and searches in your own Google Search Console." },
      { title: "What happens if I stop?", body: "Agree that your website, content and accounts stay yours." },
      { title: "Warning signs", body: "Guaranteed first place, secret methods, or hundreds of links for a very low price." },
    ],
  },

  "/best-seo-services-sri-lanka": {
    heading: "SEO Services Checklist for Comparing Quotes",
    intro: "Tick each item against a quote. If something is missing, ask whether it is included, extra or not offered.",
    table: {
      head: ["Service", "What to look for in the quote"],
      rows: [
        { cells: ["Keyword research", "A named list of searches and the page chosen for each"] },
        { cells: ["Website audit", "Problems listed in order of importance"] },
        { cells: ["Page optimisation", "How many pages are included each month"] },
        { cells: ["Content", "Who writes it and who approves it"] },
        { cells: ["Links", "The kind of websites, not only a number"] },
        { cells: ["Reporting", "Monthly clicks, searches and work completed"] },
      ],
    },
  },

  "/social-media-packages-sri-lanka": {
    heading: "Which Social Media Marketing Package Should You Choose?",
    intro: `Campaign packages run for one to four weeks. Monthly management keeps your pages active all year. An extra campaign week is ${EXTRA_WEEK_PRICE}.`,
    table: {
      head: ["Plan", "Price", "Best for"],
      rows: [
        ...socialCampaignPackages.map((p) => ({ cells: [`${p.name} campaign`, p.price, p.best] })),
        ...socialManagementPlans.map((p) => ({ cells: [p.name, `${p.price} ${p.period.replace("/ ", "per ")}`, p.best] })),
      ],
    },
    faqs: [
      { q: "Is the advertising spend included in the price?", a: "Advertising media spend is quoted separately from our fee. It is the budget paid to the platform to place your ads." },
      { q: "Should I start with a campaign or monthly management?", a: "Choose a campaign for a launch, offer or event with an end date. Choose monthly management when you need posts and page management every month." },
      { q: "What should I send before we start?", a: "Your offer, the dates, your logo, photos or video you already have, and the area and type of customer you want to reach." },
    ],
  },

  "/advertising-agencies-sri-lanka": {
    heading: "What a Full-Service Advertising Agency in Sri Lanka Handles",
    intro: "A full-service agency plans one message and delivers it through the channels that fit. These are the services you can ask Buzz Connect for.",
    blocks: [
      { title: "Direct marketing", body: "Email, SMS and WhatsApp campaigns sent to reach people quickly.", link: { label: "Multi-channel marketing", to: "/multi-channel-marketing-sri-lanka" } },
      { title: "Social media and paid ads", body: "Content, Facebook and Instagram ads, TikTok and Google Ads.", link: { label: "Meta ads agency", to: "/meta-ads-agency-sri-lanka" } },
      { title: "Search and websites", body: "Website design and SEO so people can find you when they search.", link: { label: "Website design", to: "/website-design-sri-lanka" } },
      { title: "Design and video", body: "Logos, flyers, brochures, hoardings, signboards and video editing.", link: { label: "Graphic design", to: "/graphic-designing-in-sri-lanka" } },
      { title: "Media buying", body: "Planning and booking paid space across channels.", link: { label: "Media buying", to: "/media-buying-sri-lanka" } },
    ],
    faqs: [
      { q: "How do I choose an advertising agency in Sri Lanka?", a: "Ask which channels they run themselves, who makes the creative work, how media spend is charged and what report you receive at the end." },
      { q: "What should my brief include?", a: "Your goal, the customer you want, the area, the dates, your budget range and what has worked or failed before." },
    ],
  },

  "/google-ads-sri-lanka-cost-guide": {
    heading: "How to Run Google Ads in Sri Lanka, Step by Step",
    intro: "Google Ads was formerly called Google AdWords. These are the steps for a first search campaign aimed at customers in Sri Lanka.",
    blocks: [
      { title: "1. Decide the result you want", body: "A call, a form, a WhatsApp message or a sale. This decides how you measure the ads." },
      { title: "2. Open your own account", body: "Sign up at ads.google.com with a business email you control, so the account stays yours." },
      { title: "3. Start with a Search campaign", body: "Search ads appear when people are already looking for what you sell." },
      { title: "4. Choose keywords and exclusions", body: "Use specific phrases customers type. Add negative keywords such as jobs or free if they are not your buyers." },
      { title: "5. Set location and language", body: "Target Sri Lanka, or only the cities you serve, and the languages your customers use." },
      { title: "6. Set an average daily budget", body: "Start with an amount you can keep for several weeks, then change it using real results." },
      { title: "7. Write ads that match the page", body: "Send each group of keywords to the page that answers it, not always the homepage." },
      { title: "8. Set up conversion tracking", body: "Without it you see clicks but not enquiries." },
      { title: "9. Review the search terms", body: "Each week, remove searches that waste money and add the ones that bring customers." },
    ],
    faqs: [
      { q: "How do I pay for Google Ads from Sri Lanka?", a: "The payment methods offered depend on your billing country, currency and payment setting. Check Google's payment methods page, linked below, with Sri Lanka selected." },
      { q: "Where do I get Google Ads support?", a: "Google publishes help in the Google Ads Help Center. If you want the campaign set up and managed for you, send us a message." },
    ],
    source: { label: "Google Ads Help: about payment methods", url: "https://support.google.com/google-ads/answer/2375433" },
  },

  "/tiktok-marketing-sri-lanka": {
    heading: "TikTok in Sri Lanka: Common Questions",
    intro: "Short answers to what Sri Lankan creators and businesses search for.",
    faqs: [
      { q: "Does TikTok pay for views in Sri Lanka?", a: "Not through its Creator Rewards Program. TikTok's program page, updated on 10 September 2026, lists creators in the United States, United Kingdom, Germany, Japan, South Korea, France, Mexico and Brazil. Sri Lanka is not on the list." },
      { q: "How can a Sri Lankan creator or business earn from TikTok?", a: "Common routes are paid work with brands and using videos to sell your own products or services." },
      { q: "Is TikTok useful for a business in Sri Lanka?", a: "It suits businesses that can show their product in short video, such as food, fashion, travel and education. Test a few videos before committing a large budget." },
    ],
    source: { label: "TikTok Creator Academy: Creator Rewards Program", url: "https://www.tiktok.com/creator-academy/en/article/creator-rewards-program" },
  },

  "/digital-marketing-cost-sri-lanka": {
    heading: "What Affects Digital Marketing Agency Rates",
    intro: "Two quotes can look very different because they include different work. Compare these items before comparing totals.",
    blocks: [
      { title: "Number of channels", body: "Each channel needs its own planning, content and reporting." },
      { title: "Management fee and ad spend", body: "The fee pays the agency. Ad spend pays Google, Meta or TikTok. Ask to see them as separate lines." },
      { title: "Content production", body: "Video shoots and product photography cost more than designed posts." },
      { title: "Amount of work each month", body: "Posts, campaigns, pages and revisions should be written down as numbers." },
      { title: "Reach and list size", body: "Email, SMS and WhatsApp campaigns are priced around how many people receive them." },
    ],
  },

  "/graphic-designing-in-sri-lanka": {
    heading: "Graphic Design Charges in Sri Lanka: Our Price List",
    intro: "Single designs start from LKR 2,500. Packages group several items for a new or growing business.",
    table: {
      head: ["Item", "Price", "What it covers"],
      rows: [
        ...designPackages.map((p) => ({ cells: [`${p.name} package`, p.price, p.items.slice(0, 4).join(", ")] })),
        { cells: ["Video editing", "From LKR 8,000", "Depends on length, effects and turnaround"], link: { label: "Video editing", to: "/video-editing-sri-lanka" } },
      ],
    },
    faqs: [
      { q: "What changes a design charge?", a: "The number of items and concepts, revisions, the file types you need and how quickly you need them." },
    ],
  },

  "/advertising-sri-lanka": {
    heading: "Choosing Advertising in Sri Lanka for 2027: Goal First",
    intro: "Pick one main goal before you pick a channel. Then set the budget and the dates.",
    table: {
      head: ["Your goal", "Start with"],
      rows: [
        { cells: ["Quick awareness for a launch or offer", "Brand Blast 360"], link: { label: "Brand Blast 360", to: "/brand-blast-360" } },
        { cells: ["Reach people who are already searching", "Google Ads"], link: { label: "Google Ads", to: "/google-ads-sri-lanka" } },
        { cells: ["Show your product to a chosen audience", "Facebook and Instagram ads"], link: { label: "Facebook and Instagram ads", to: "/meta-ads-agency-sri-lanka" } },
        { cells: ["Send a time-limited offer directly", "SMS marketing"], link: { label: "SMS marketing", to: "/sms-marketing" } },
        { cells: ["Explain a service in more detail", "Email marketing"], link: { label: "Email marketing", to: "/email-marketing" } },
        { cells: ["Be found month after month", "SEO"], link: { label: "SEO", to: "/seo-sri-lanka" } },
      ],
    },
  },

  "/social-media-marketing-sri-lanka": {
    inline: true,
    heading: "Social Media Marketing Reporting: What to Measure and Improve",
    intro: "Agree the business objective before launch, then read campaign delivery alongside the quality of the response. A useful report explains what happened, what it cost and which decision comes next—not just how many likes a post received.",
    blocks: [
      { title: "1. Offer and goal", body: "Agree what you are promoting and what a good response looks like: messages, calls, visits or sales. Define a qualified enquiry before counting leads, so the report measures the people your business can actually serve." },
      { title: "2. Audience", body: "Choose locations and audience segments based on who buys from you now. Discuss the customer's language, buying questions and the areas you can serve before approving content. Test audience choices rather than assuming one segment fits every offer." },
      { title: "3. Content", body: "Prepare designs or short videos that explain the offer and next step. Compare creative versions against the same objective. A version that earns more attention is not necessarily the version that brings better enquiries." },
      { title: "4. Advertising spend", body: "Keep platform spend separate from monthly agency fees. Compare cost per enquiry with lead quality and customer value. Record the dates and budget of each test before deciding to increase spend or change the audience." },
      { title: "5. Follow-up", body: "Review whether enquiries received a reply, whether the prospect qualified and whether a booking or sale followed. Use appropriate consent for remarketing or direct outreach. A captured message is the beginning of the sales conversation, not a completed sale.", link: { label: "Lead follow-up services", to: "/lead-follow-up-services-sri-lanka" } },
      { title: "6. Report and next action", body: "Review campaign dates, delivery, response, costs and the agreed business outcome together. Reconcile platform-attributed conversions with your own records where possible. Decide which creative, audience or offer to retain and which to test next.", link: { label: "Social media lead generation", to: "/social-media-lead-generation-sri-lanka" } },
    ],
    table: {
      head: ["Campaign objective", "Useful measures", "What to check before judging success"],
      rows: [
        { cells: ["Awareness", "Relevant reach, frequency and video engagement", "Did the campaign reach the audience and location in the brief?"] },
        { cells: ["Website traffic", "Landing-page visits and meaningful actions", "Did visitors reach a useful page and take the intended next step?"] },
        { cells: ["Lead generation", "Qualified enquiries and cost per qualified lead", "Do the enquiries fit your offer, service area and qualification criteria?"] },
        { cells: ["Bookings or sales", "Confirmed outcomes and acquisition cost where measurable", "Are outcomes supported by business records rather than clicks alone?"] },
      ],
    },
  },

  "/meta-ads-agency-sri-lanka": {
    heading: "How to Run Meta Ads in Sri Lanka",
    intro: "Meta Ads Manager runs ads on Facebook and Instagram. These are the steps for a first campaign.",
    blocks: [
      { title: "1. Prepare your pages", body: "Have a Facebook Page and, if you use it, an Instagram account that belong to your business." },
      { title: "2. Open Ads Manager", body: "Set up the ad account and payment method under your own business, so you keep control." },
      { title: "3. Pick the objective", body: "Choose between awareness, traffic, engagement, leads, app promotion and sales." },
      { title: "4. Choose the audience", body: "Set Sri Lanka or your service cities, then age and interests if they matter." },
      { title: "5. Set budget and dates", body: "A daily or total budget, running long enough to compare results." },
      { title: "6. Add two or three versions", body: "Use different images or videos so you can see what works." },
      { title: "7. Check results", body: "Look at cost per message, lead or sale, not only likes." },
    ],
    faqs: [
      { q: "Where do I get Meta ads support?", a: "Meta publishes help in its Business Help Center. If you want the ads set up and managed for you, send us a message." },
    ],
  },

  "/logo-design-sri-lanka": {
    heading: "Before You Order a Logo in Sri Lanka",
    intro: "A short brief saves revision rounds. We typically show 3 to 5 concepts and deliver in about 3 to 7 business days, depending on complexity.",
    blocks: [
      { title: "What to send us", body: "Your business name exactly as it should appear, what you sell, who buys it and a few logos you like or dislike." },
      { title: "Where it will be used", body: "Signboard, packaging, uniforms, website or social media. Small and large uses need checking." },
      { title: "What you receive", body: "Editable AI or EPS files, plus PNG, SVG and PDF versions." },
    ],
  },

  "/website-design-sri-lanka": {
    heading: "Planning a Website in Sri Lanka: A Practical Guide",
    intro: "Decide what the website must do before you compare designs: bring enquiries, take orders or show your work.",
    table: {
      head: ["Type of website", "Plan for"],
      rows: [
        { cells: ["Business website", "Services, proof of your work, contact details and a clear enquiry button"], link: { label: "Business website", to: "/web-design-packages-sri-lanka" } },
        { cells: ["Online store", "Product photos, delivery areas, payment and order handling"], link: { label: "Online store", to: "/ecommerce-website-development-sri-lanka" } },
        { cells: ["Custom system", "Bookings, accounts or other functions beyond normal pages"], link: { label: "Custom system", to: "/web-development-company-sri-lanka" } },
      ],
    },
    blocks: [
      { title: "Pages and content", body: "List the pages and who will supply text and photos. Waiting for content is a common cause of delay." },
      { title: "Mobile first", body: "Check every page on a phone, including forms and call or WhatsApp buttons." },
      { title: "Ownership", body: "Ask who holds the domain, hosting and login details." },
      { title: "Search basics", body: "Each main service should have its own page with a clear title.", link: { label: "What affects website cost", to: "/website-cost-sri-lanka" } },
    ],
  },

  "/photo-editing-sri-lanka": {
    heading: "Sending Photos for Editing: Quick Answers",
    intro: "These help you get the edit right the first time.",
    faqs: [
      { q: "Which file should I send?", a: "Send the original full-size file, not a screenshot or a copy compressed by a chat app." },
      { q: "How do I explain the edit I want?", a: "Say where the photo will be used, such as a web shop, a flyer or a post, and share one example of the look you like." },
    ],
  },

  "/video-editing-sri-lanka": {
    heading: "Preparing a Video Editing Brief: Quick Answers",
    intro: "These help the first draft come close to what you want.",
    faqs: [
      { q: "How should I send raw footage?", a: "Share the original files through a file-sharing link so the quality is not reduced." },
      { q: "Should the video be vertical or wide?", a: "Vertical suits Reels and TikTok. Wide suits YouTube and websites. Say if you need both." },
      { q: "What should the brief say?", a: "The goal, the length, the key message, any text or captions, and the date you need it." },
    ],
  },
};
