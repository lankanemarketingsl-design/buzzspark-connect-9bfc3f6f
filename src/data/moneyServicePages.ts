// Money-keyword service pages (web development, SEO, SMS, social companies).
// Packages are "Price on request" by owner choice. Static SEO HTML is parsed from
// this file by vite.config.ts, so keep `slug:` at 4-space indent and FAQs on one line.

export interface MoneyLink { label: string; to: string }
export interface MoneyPage {
  slug: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  keywords: string;
  answer: string;
  intro: string[];
  hub: MoneyLink;
  servicesHeading: string;
  services: { title: string; desc: string }[];
  packages: { name: string; bestFor: string; items: string[] }[];
  process: { step: string; desc: string }[];
  faqs: { q: string; a: string }[];
  related: MoneyLink[];
  waText: string;
  serviceType: string;
}

const WEB_HUB: MoneyLink = { label: "Website Design Sri Lanka", to: "/website-design-sri-lanka" };
const SEO_HUB: MoneyLink = { label: "SEO Sri Lanka", to: "/seo-sri-lanka" };
const SMS_HUB: MoneyLink = { label: "SMS Marketing", to: "/sms-marketing" };
const SOCIAL_HUB: MoneyLink = { label: "Social Media Marketing Sri Lanka", to: "/social-media-marketing-sri-lanka" };

const webRelated: MoneyLink[] = [
  { label: "Web development company Sri Lanka", to: "/web-development-company-sri-lanka" },
  { label: "Web design packages Sri Lanka", to: "/web-design-packages-sri-lanka" },
  { label: "Ecommerce website development", to: "/ecommerce-website-development-sri-lanka" },
  { label: "Website cost in Sri Lanka", to: "/website-cost-sri-lanka" },
  { label: "Web design Colombo", to: "/web-design-colombo" },
  { label: "SEO packages Sri Lanka", to: "/seo-packages-sri-lanka" },
  { label: "SEO agency Sri Lanka", to: "/seo-agency-sri-lanka" },
];
const seoRelated: MoneyLink[] = [
  { label: "SEO agency Sri Lanka", to: "/seo-agency-sri-lanka" },
  { label: "SEO packages Sri Lanka", to: "/seo-packages-sri-lanka" },
  { label: "SEO services Sri Lanka", to: "/seo-services-sri-lanka" },
  { label: "SEO cost Sri Lanka", to: "/seo-cost-sri-lanka" },
  { label: "Web development company Sri Lanka", to: "/web-development-company-sri-lanka" },
  { label: "New website and SEO cost", to: "/website-cost-sri-lanka" },
];
const smsRelated: MoneyLink[] = [
  { label: "SMS gateway Sri Lanka", to: "/sms-gateway-sri-lanka" },
  { label: "Bulk SMS Sri Lanka", to: "/bulk-sms-sri-lanka" },
  { label: "SMS marketing", to: "/sms-marketing" },
  { label: "WhatsApp marketing", to: "/whatsapp-marketing" },
  { label: "Email marketing", to: "/email-marketing" },
];

const webPackages = [
  { name: "Starter", bestFor: "New businesses that need a professional online presence", items: ["Up to 5 pages", "Mobile-friendly design", "WhatsApp and call buttons", "Basic on-page SEO", "Contact form"] },
  { name: "Growth", bestFor: "Businesses that want enquiries from Google", items: ["Up to 15 pages", "Custom design", "Service and location pages", "SEO setup and Search Console", "Speed optimisation"] },
  { name: "Dominate", bestFor: "Online stores and larger companies", items: ["Ecommerce or custom features", "Payment gateway integration", "Admin dashboard", "Full SEO structure", "Training and support"] },
];
const seoPackages = [
  { name: "Starter", bestFor: "Local businesses targeting a few key searches", items: ["Keyword research", "On-page SEO for key pages", "Google Business Profile setup", "Monthly report"] },
  { name: "Growth", bestFor: "Businesses competing across a city or category", items: ["Everything in Starter", "New service and location pages", "Technical SEO fixes", "Monthly content", "Search Console tracking"] },
  { name: "Dominate", bestFor: "Competitive national searches", items: ["Everything in Growth", "Link building and PR", "Content cluster strategy", "Competitor monitoring", "Monthly strategy call"] },
];
const smsPackages = [
  { name: "Starter", bestFor: "Small promotions and customer updates", items: ["Branded sender ID setup", "Message writing", "Delivery report"] },
  { name: "Growth", bestFor: "Regular campaigns to your customer list", items: ["Everything in Starter", "Scheduled campaigns", "Contact list segmentation", "Opt-out handling"] },
  { name: "Dominate", bestFor: "Large volumes and system integration", items: ["Everything in Growth", "API / gateway integration", "OTP and transactional SMS", "Dedicated support"] },
];

const webProcess = [
  { step: "Discovery call", desc: "We learn what you sell, who buys and what the site must do: calls, WhatsApp, bookings or sales." },
  { step: "Sitemap and design", desc: "We plan pages around the searches your customers use, then design the look for approval." },
  { step: "Build and content", desc: "We develop the site, add your content and set up forms, WhatsApp and tracking." },
  { step: "SEO and launch", desc: "Titles, speed, sitemap and Search Console are set up before the site goes live." },
];
const seoProcess = [
  { step: "Audit", desc: "We check your site, current Google positions and competitors." },
  { step: "Keyword plan", desc: "We pick searches that bring buyers, not just visitors." },
  { step: "On-page and content", desc: "We fix pages, add new service pages and improve titles." },
  { step: "Authority and reporting", desc: "We build links and listings and report positions and clicks every month." },
];
const smsProcess = [
  { step: "Setup", desc: "We register your sender ID and prepare your opted-in contact list." },
  { step: "Message", desc: "We write short messages with one clear action." },
  { step: "Send", desc: "Campaigns go out at the right time, with opt-out handling." },
  { step: "Report", desc: "You get delivery and response reports after every campaign." },
];

export const moneyServicePages: MoneyPage[] = [
  {
    slug: "web-development-company-sri-lanka",
    navLabel: "Web Development",
    metaTitle: "Web Development Company in Sri Lanka | Buzz Connect",
    metaDescription: "Web development company in Sri Lanka building fast, SEO-ready business websites, ecommerce stores and custom web apps. Get a quote on WhatsApp.",
    h1: "Web Development Company in Sri Lanka",
    keywords: "web development company in sri lanka, web development sri lanka, web developer sri lanka, website development sri lanka",
    answer: "Buzz Connect is a web development company in Sri Lanka that builds business websites, ecommerce stores and custom web apps designed to bring enquiries from Google and social media. Prices depend on your pages and features, so we quote after a short call.",
    intro: ["Most business websites in Sri Lanka look fine but bring no enquiries. They are slow, missing the pages people search for, and have no clear way to contact the business.", "We build websites as part of a marketing system: SEO structure, WhatsApp buttons, tracking and landing pages that work with your ads and social media."],
    hub: WEB_HUB,
    servicesHeading: "Web development services we offer",
    services: [
      { title: "Business websites", desc: "Company websites with service pages, contact options and SEO structure." },
      { title: "Ecommerce development", desc: "Online stores with product catalogue, cart and local payment gateways." },
      { title: "Landing pages", desc: "Campaign pages built to turn ad clicks into WhatsApp messages and calls." },
      { title: "Custom web apps", desc: "Booking systems, dashboards and portals built around your process." },
      { title: "Website redesign", desc: "Rebuild an old site without losing the Google rankings you already have." },
      { title: "Maintenance and support", desc: "Updates, backups, security and content changes after launch." },
    ],
    packages: webPackages,
    process: webProcess,
    faqs: [
      { q: "How much does web development cost in Sri Lanka?", a: "It depends on the number of pages, design and features such as ecommerce or bookings. We give a fixed quote after a short call, so you know the full cost before we start." },
      { q: "How long does it take to build a website?", a: "A standard business website usually takes two to four weeks once content is ready. Ecommerce and custom systems take longer and we give a timeline with the quote." },
      { q: "Will my website be SEO friendly?", a: "Yes. Every site we build includes page titles, descriptions, a sitemap, fast loading and a structure planned around the searches your customers use." },
      { q: "Do you build ecommerce websites?", a: "Yes. We build online stores with product management, cart, delivery options and Sri Lankan payment gateways." },
      { q: "Can you redesign my existing website without losing rankings?", a: "Yes. We keep your ranking URLs or redirect them properly and carry over the content that Google already values." },
      { q: "Do I own the website?", a: "Yes. The domain, content and website are yours, and we hand over access when the project is complete." },
      { q: "Do you provide hosting and maintenance?", a: "We can arrange hosting and offer maintenance plans for updates, backups and changes. Ask us for the options that suit your site." },
      { q: "Can the website connect to WhatsApp?", a: "Yes. We add WhatsApp buttons with pre-filled messages so enquiries go straight to your sales team." },
    ],
    related: webRelated.filter((l) => l.to !== "/web-development-company-sri-lanka"),
    waText: "Hi Buzz Connect, I need a quote for web development.",
    serviceType: "Web Development",
  },
  {
    slug: "web-design-packages-sri-lanka",
    navLabel: "Web Design Packages",
    metaTitle: "Web Design Packages Sri Lanka | Starter to Ecommerce",
    metaDescription: "Compare web design packages in Sri Lanka: Starter, Growth and Dominate websites with SEO, WhatsApp and mobile design included. Price on request.",
    h1: "Web Design Packages in Sri Lanka",
    keywords: "web design packages sri lanka, website packages sri lanka, web design price sri lanka, website design packages",
    answer: "Our web design packages in Sri Lanka come in three levels: Starter for a professional presence, Growth for businesses that want Google enquiries, and Dominate for ecommerce and larger sites. Each is quoted on request based on your pages and features.",
    intro: ["Choosing a website package is easier when you know what you get. Each package below lists what is included, and every one comes mobile-friendly with WhatsApp and call buttons.", "Tell us what you need and we will recommend the right package and send a fixed quote."],
    hub: WEB_HUB,
    servicesHeading: "Included in every package",
    services: [
      { title: "Mobile-first design", desc: "Most Sri Lankan visitors browse on phones, so we design for mobile first." },
      { title: "WhatsApp and call buttons", desc: "Every page makes it easy to contact you." },
      { title: "Basic SEO", desc: "Titles, descriptions and a sitemap so Google can find your pages." },
      { title: "Secure setup", desc: "HTTPS and a clean, fast build." },
    ],
    packages: webPackages,
    process: webProcess,
    faqs: [
      { q: "Which web design package should I choose?", a: "Starter suits new businesses, Growth suits businesses that want enquiries from Google, and Dominate suits online stores and larger companies. We help you choose on a short call." },
      { q: "Why is the price on request?", a: "Website costs vary with pages, content and features. A quote after a short call is more accurate than a fixed list price." },
      { q: "Can I upgrade my package later?", a: "Yes. You can start with Starter and add pages, SEO or ecommerce later without rebuilding." },
      { q: "Is the domain included?", a: "We can register a .lk or .com domain for you or use one you already own. Ask us and we will include it in your quote." },
      { q: "Do packages include content writing?", a: "We can write the page content for you or work with content you provide." },
      { q: "Are there monthly fees?", a: "Hosting and optional maintenance are separate. We explain all ongoing costs before you start." },
    ],
    related: webRelated.filter((l) => l.to !== "/web-design-packages-sri-lanka"),
    waText: "Hi Buzz Connect, please send me your web design packages.",
    serviceType: "Web Design",
  },
  {
    slug: "ecommerce-website-development-sri-lanka",
    navLabel: "Ecommerce Websites",
    metaTitle: "Ecommerce Website Development Sri Lanka | Online Stores",
    metaDescription: "Ecommerce website development in Sri Lanka: online stores with local payment gateways, delivery options and SEO. Get a quote from Buzz Connect.",
    h1: "Ecommerce Website Development in Sri Lanka",
    keywords: "ecommerce website development sri lanka, online store sri lanka, ecommerce website sri lanka, online shop development",
    answer: "We build ecommerce websites in Sri Lanka with product catalogues, cart and checkout, local payment gateways, delivery options and SEO, so your store can sell beyond Facebook and Instagram. Pricing is on request.",
    intro: ["Selling only through social media messages limits how much you can grow. An online store lets customers browse, order and pay any time.", "We set up your store and connect it to your marketing: product pages built for Google, Meta catalogue ads and remarketing."],
    hub: WEB_HUB,
    servicesHeading: "What we build for online stores",
    services: [
      { title: "Product catalogue", desc: "Categories, variants, stock and product photos." },
      { title: "Cart and checkout", desc: "Simple checkout with cash on delivery and card payments." },
      { title: "Payment gateways", desc: "Integration with Sri Lankan payment providers." },
      { title: "Delivery settings", desc: "Delivery areas and charges across Sri Lanka." },
      { title: "Order management", desc: "An admin area to manage orders and customers." },
      { title: "Store marketing", desc: "SEO product pages, Meta catalogue ads and remarketing." },
    ],
    packages: webPackages,
    process: webProcess,
    faqs: [
      { q: "How much does an ecommerce website cost in Sri Lanka?", a: "It depends on the number of products, features and payment options. We quote after understanding your store." },
      { q: "Can customers pay online?", a: "Yes. We integrate local card payment gateways and can also offer cash on delivery." },
      { q: "Can I manage products myself?", a: "Yes. You get an admin area to add products, change prices and manage orders, and we train your team." },
      { q: "Will my store show on Google?", a: "Yes. Product and category pages are built with SEO so they can appear in Google search." },
      { q: "Can you move my Facebook shop to a website?", a: "Yes. We can move your products to a website and connect it to your Facebook and Instagram pages." },
      { q: "Do you help with marketing after launch?", a: "Yes. As a full advertising agency we run Meta ads, Google ads, SMS and email campaigns for online stores." },
    ],
    related: webRelated.filter((l) => l.to !== "/ecommerce-website-development-sri-lanka"),
    waText: "Hi Buzz Connect, I want an ecommerce website.",
    serviceType: "Ecommerce Website Development",
  },
  {
    slug: "website-cost-sri-lanka",
    navLabel: "Website Cost",
    metaTitle: "Website Cost in Sri Lanka 2026 | What Affects the Price",
    metaDescription: "How much does a website cost in Sri Lanka? See what affects website prices: pages, design, ecommerce, SEO, hosting and maintenance. Free quote on WhatsApp.",
    h1: "Website Cost in Sri Lanka",
    keywords: "website cost sri lanka, website price in sri lanka, web design price sri lanka, how much does a website cost sri lanka",
    answer: "The cost of a website in Sri Lanka depends mainly on the number of pages, custom design, features like ecommerce or bookings, content writing, SEO, and ongoing hosting and maintenance. Buzz Connect gives a fixed quote on request after a short call.",
    intro: ["Website prices in Sri Lanka vary widely because two websites can look similar but include very different work.", "This guide explains what you are paying for, so you can compare quotes fairly."],
    hub: WEB_HUB,
    servicesHeading: "What affects website cost",
    services: [
      { title: "Number of pages", desc: "More pages mean more design, content and SEO work." },
      { title: "Template vs custom design", desc: "Custom design takes longer but fits your brand." },
      { title: "Features", desc: "Ecommerce, bookings, logins and integrations add development time." },
      { title: "Content and photos", desc: "Writing content or a photo shoot adds to the cost." },
      { title: "SEO setup", desc: "Proper SEO structure costs more upfront but brings enquiries." },
      { title: "Hosting and maintenance", desc: "Ongoing costs for hosting, domain, updates and backups." },
    ],
    packages: webPackages,
    process: webProcess,
    faqs: [
      { q: "How much does a website cost in Sri Lanka?", a: "There is no single price. A small business website costs much less than an ecommerce store or custom system. Send us your requirements for a fixed quote." },
      { q: "Why are some websites very cheap?", a: "Very cheap websites often reuse templates without SEO, speed work or support, and may not bring enquiries." },
      { q: "What ongoing costs should I expect?", a: "Domain renewal, hosting and optional maintenance. We list these before you start." },
      { q: "Is SEO included in the website cost?", a: "Basic SEO is included in our builds. Ongoing SEO to rank higher is a separate monthly service." },
      { q: "How can I reduce my website cost?", a: "Start with fewer pages, provide your own content and photos, and add features later." },
      { q: "Do you offer payment in stages?", a: "Yes, projects are usually paid in stages. We agree the terms in the quote." },
    ],
    related: webRelated.filter((l) => l.to !== "/website-cost-sri-lanka"),
    waText: "Hi Buzz Connect, how much will my website cost?",
    serviceType: "Web Design",
  },
  {
    slug: "web-design-colombo",
    navLabel: "Web Design Colombo",
    metaTitle: "Web Design Colombo | Website Design Company in Colombo",
    metaDescription: "Web design in Colombo for businesses that want more enquiries: mobile-friendly, SEO-ready websites with WhatsApp contact. Talk to Buzz Connect.",
    h1: "Web Design in Colombo",
    keywords: "web design colombo, website design colombo, web design company colombo, web developer colombo",
    answer: "Buzz Connect designs websites for businesses in Colombo and across Sri Lanka, with mobile-friendly layouts, SEO structure and WhatsApp contact built in. We meet online or in person and quote on request.",
    intro: ["Colombo businesses compete hard for the same customers online. A website that loads fast, ranks for local searches and makes contact easy gives you an edge.", "We also build location pages so you can appear for searches in Colombo suburbs and other cities you serve."],
    hub: WEB_HUB,
    servicesHeading: "Web design services for Colombo businesses",
    services: [
      { title: "Business websites", desc: "Company sites for service providers, retailers and professionals." },
      { title: "Local SEO pages", desc: "Pages for the areas you serve, linked to your Google Business Profile." },
      { title: "Ecommerce stores", desc: "Online shops with local payments and delivery." },
      { title: "Landing pages", desc: "Pages for your Meta and Google ad campaigns." },
    ],
    packages: webPackages,
    process: webProcess,
    faqs: [
      { q: "Do you work with businesses outside Colombo?", a: "Yes. We work with businesses across Sri Lanka, including Kandy, Galle and Kurunegala, mostly online." },
      { q: "Can we meet in person?", a: "Yes, meetings can be arranged. Most projects run smoothly over WhatsApp and video calls." },
      { q: "Will my website rank in Colombo searches?", a: "We build local SEO structure and can connect your Google Business Profile. Rankings depend on competition, and ongoing SEO helps." },
      { q: "How much does web design cost in Colombo?", a: "Pricing depends on pages and features. We send a fixed quote after a short call." },
      { q: "How fast can you deliver?", a: "Standard business websites usually take two to four weeks once content is ready." },
    ],
    related: webRelated.filter((l) => l.to !== "/web-design-colombo"),
    waText: "Hi Buzz Connect, I need web design in Colombo.",
    serviceType: "Web Design",
  },
  {
    slug: "seo-agency-sri-lanka",
    navLabel: "SEO Agency",
    metaTitle: "SEO Agency in Sri Lanka | Rank Higher on Google",
    metaDescription: "SEO agency in Sri Lanka helping businesses rank for money keywords on Google: audits, on-page SEO, content and link building. Talk to Buzz Connect.",
    h1: "SEO Agency in Sri Lanka",
    keywords: "seo agency sri lanka, seo agency in sri lanka, seo company sri lanka, seo firm sri lanka",
    answer: "Buzz Connect is an SEO agency in Sri Lanka that helps businesses rank for the searches buyers use, through technical fixes, service pages, content and local authority building. Plans are priced on request after a free audit.",
    intro: ["Ranking for your brand name is easy. Ranking for searches like 'service + Sri Lanka' is what brings new customers.", "We focus on money keywords, measure with Google Search Console and report positions and clicks every month."],
    hub: SEO_HUB,
    servicesHeading: "What our SEO agency does",
    services: [
      { title: "SEO audit", desc: "Technical, content and competitor review of your site." },
      { title: "Keyword strategy", desc: "Searches with buying intent in Sri Lanka." },
      { title: "On-page SEO", desc: "Titles, headings, content and internal links." },
      { title: "Local SEO", desc: "Google Business Profile, listings and location pages." },
      { title: "Content", desc: "Service pages and articles that answer real questions." },
      { title: "Link building", desc: "Relevant Sri Lankan links and mentions." },
    ],
    packages: seoPackages,
    process: seoProcess,
    faqs: [
      { q: "How long does SEO take to work?", a: "Most sites see movement within two to three months, and stronger results in four to six months, depending on competition." },
      { q: "Can you guarantee number one on Google?", a: "No honest agency can guarantee positions. We focus on the work that improves rankings and report results openly." },
      { q: "How much does SEO cost in Sri Lanka?", a: "It depends on your site and competition. We quote after a free audit." },
      { q: "Do you do SEO for small businesses?", a: "Yes. Our Starter plan focuses on a few key searches and local SEO." },
      { q: "How do you report results?", a: "Monthly reports with positions, clicks and pages from Google Search Console, plus what we will do next." },
      { q: "Do you also build websites?", a: "Yes. We can fix your current site or build a new SEO-ready one." },
    ],
    related: seoRelated.filter((l) => l.to !== "/seo-agency-sri-lanka"),
    waText: "Hi Buzz Connect, I want a free SEO audit.",
    serviceType: "Search Engine Optimization",
  },
  {
    slug: "seo-packages-sri-lanka",
    navLabel: "SEO Packages",
    metaTitle: "SEO Packages Sri Lanka | Starter, Growth & Dominate Plans",
    metaDescription: "Compare SEO packages in Sri Lanka: Starter, Growth and Dominate monthly plans with keyword research, on-page SEO, content and reporting. Price on request.",
    h1: "SEO Packages in Sri Lanka",
    keywords: "seo packages sri lanka, seo package price sri lanka, seo price in sri lanka, monthly seo packages",
    answer: "Our SEO packages in Sri Lanka come as three monthly plans: Starter for local businesses, Growth for city and category competition, and Dominate for national searches. Each plan is priced on request after a free audit.",
    intro: ["SEO packages should be clear about what work happens each month. Each plan below lists what is included.", "Start with a free audit and we will recommend the plan that matches your goals and competition."],
    hub: SEO_HUB,
    servicesHeading: "Included in every SEO package",
    services: [
      { title: "Search Console setup", desc: "Track positions and clicks from Google." },
      { title: "Keyword plan", desc: "Searches with buying intent." },
      { title: "On-page fixes", desc: "Titles, headings and content improvements." },
      { title: "Monthly report", desc: "Clear results and next steps." },
    ],
    packages: seoPackages,
    process: seoProcess,
    faqs: [
      { q: "Which SEO package is right for me?", a: "Starter suits local businesses, Growth suits businesses competing in a city or category, and Dominate suits competitive national searches." },
      { q: "Why is pricing on request?", a: "SEO effort depends on your site and competitors. A free audit lets us quote accurately." },
      { q: "Is there a minimum contract?", a: "SEO needs a few months to show results. We agree the term with you before starting." },
      { q: "Can I change packages?", a: "Yes. You can move up or down between plans." },
      { q: "Do packages include content writing?", a: "Growth and Dominate include monthly content. Starter focuses on optimising existing pages." },
      { q: "Do you work with any website platform?", a: "Yes. We work with most platforms, including WordPress and custom sites." },
    ],
    related: seoRelated.filter((l) => l.to !== "/seo-packages-sri-lanka"),
    waText: "Hi Buzz Connect, please send me your SEO packages.",
    serviceType: "Search Engine Optimization",
  },
  {
    slug: "sms-gateway-sri-lanka",
    navLabel: "SMS Gateway",
    metaTitle: "SMS Gateway Sri Lanka | Bulk SMS API & Branded Sender ID",
    metaDescription: "SMS gateway in Sri Lanka for businesses: branded sender ID, bulk SMS campaigns, OTP and transactional SMS with API integration. Talk to Buzz Connect.",
    h1: "SMS Gateway in Sri Lanka",
    keywords: "sms gateway sri lanka, sms api sri lanka, sms service sri lanka, otp sms sri lanka",
    answer: "Buzz Connect provides SMS gateway services in Sri Lanka for promotional campaigns, OTP and transactional messages, with branded sender IDs, delivery reports and API integration for your website or system. Pricing is on request.",
    intro: ["An SMS gateway lets your business send messages to customers at scale, either from a dashboard or automatically from your own system.", "We help with setup, sender ID registration, message writing and integration, so you can start quickly."],
    hub: SMS_HUB,
    servicesHeading: "SMS gateway services",
    services: [
      { title: "Branded sender ID", desc: "Messages show your business name instead of a number." },
      { title: "Bulk promotional SMS", desc: "Campaigns to your opted-in customer list." },
      { title: "OTP and transactional SMS", desc: "Login codes, order updates and reminders." },
      { title: "API integration", desc: "Connect SMS to your website, app or POS." },
      { title: "Delivery reports", desc: "See which messages were delivered." },
      { title: "Opt-out handling", desc: "Respect unsubscribe requests automatically." },
    ],
    packages: smsPackages,
    process: smsProcess,
    faqs: [
      { q: "What is an SMS gateway?", a: "It is a service that lets businesses send SMS messages in bulk or automatically from their own systems." },
      { q: "Can I use my business name as the sender?", a: "Yes. We help register a branded sender ID so messages show your business name." },
      { q: "Can the gateway connect to my website or system?", a: "Yes. We provide API integration for OTP, order updates and automated messages." },
      { q: "How much does an SMS gateway cost in Sri Lanka?", a: "It depends on message volume and type. Tell us your expected volume for a quote." },
      { q: "Do you send to all Sri Lankan networks?", a: "Yes, messages are delivered across major Sri Lankan mobile networks." },
      { q: "Do I need customer consent?", a: "Yes. Promotional SMS should only go to customers who agreed to receive them, with an easy way to opt out." },
    ],
    related: smsRelated.filter((l) => l.to !== "/sms-gateway-sri-lanka"),
    waText: "Hi Buzz Connect, I need an SMS gateway.",
    serviceType: "SMS Gateway",
  },
  {
    slug: "bulk-sms-sri-lanka",
    navLabel: "Bulk SMS",
    metaTitle: "Bulk SMS Sri Lanka | Bulk SMS Service for Businesses",
    metaDescription: "Bulk SMS service in Sri Lanka: send promotions, offers and reminders to opted-in customers with a branded sender ID and delivery reports. Talk to Buzz Connect.",
    h1: "Bulk SMS Service in Sri Lanka",
    keywords: "bulk sms sri lanka, bulk sms service sri lanka, bulk sms, sms marketing sri lanka",
    answer: "Our bulk SMS service in Sri Lanka sends promotions, offers and reminders to your opted-in customers under your business name, with message writing, scheduling and delivery reports included. Pricing is on request.",
    intro: ["SMS is read quickly and works on every phone, which makes it ideal for time-sensitive offers and reminders.", "We handle the setup and campaigns, or give you the tools to send them yourself."],
    hub: SMS_HUB,
    servicesHeading: "What our bulk SMS service includes",
    services: [
      { title: "Campaign planning", desc: "Who to message, when, and with which offer." },
      { title: "Message writing", desc: "Short messages in Sinhala, Tamil or English." },
      { title: "Branded sender ID", desc: "Your business name as the sender." },
      { title: "Scheduling", desc: "Send at the times your customers respond." },
      { title: "List management", desc: "Segmenting and cleaning your contact list." },
      { title: "Reports", desc: "Delivery and response reports." },
    ],
    packages: smsPackages,
    process: smsProcess,
    faqs: [
      { q: "How does bulk SMS work?", a: "You provide an opted-in contact list and an offer. We write the message and send it under your business name, then report delivery." },
      { q: "Can I send in Sinhala and Tamil?", a: "Yes. Messages can be sent in Sinhala, Tamil or English." },
      { q: "How much does bulk SMS cost in Sri Lanka?", a: "It depends on the number of messages and how often you send. Contact us for a quote." },
      { q: "Can I schedule messages?", a: "Yes. Campaigns can be scheduled in advance." },
      { q: "Is bulk SMS better than WhatsApp or email?", a: "Each works differently. SMS is fast and reaches every phone. Many clients combine SMS with WhatsApp and email." },
      { q: "Do you provide contact lists?", a: "We send to customers who have agreed to receive messages, and always include opt-out options." },
    ],
    related: smsRelated.filter((l) => l.to !== "/bulk-sms-sri-lanka"),
    waText: "Hi Buzz Connect, I want to send bulk SMS.",
    serviceType: "Bulk SMS",
  },
  {
    slug: "social-media-marketing-companies-sri-lanka",
    navLabel: "Social Media Marketing Companies",
    metaTitle: "Social Media Marketing Companies in Sri Lanka | How to Choose",
    metaDescription: "Comparing social media marketing companies in Sri Lanka? See what to check: services, reporting, ad management and contracts. Then talk to Buzz Connect.",
    h1: "Social Media Marketing Companies in Sri Lanka",
    keywords: "social media marketing companies in sri lanka, social media marketing agency in sri lanka, social media agency sri lanka",
    answer: "When comparing social media marketing companies in Sri Lanka, check what is included, who manages your ads, how results are reported and whether you own your pages and content. Buzz Connect offers content, ads and reporting together, with packages on our social media packages page.",
    intro: ["There are many social media companies in Sri Lanka, from freelancers to full agencies. The right choice depends on whether you need posts, ads, leads or all of them.", "Use the checklist below to compare offers before you sign."],
    hub: SOCIAL_HUB,
    servicesHeading: "What to check before choosing a company",
    services: [
      { title: "Services included", desc: "Posts only, or content, ads and lead handling too?" },
      { title: "Ad management", desc: "Who sets up and optimises your Meta and TikTok ads?" },
      { title: "Reporting", desc: "Do reports show enquiries and sales, not just likes?" },
      { title: "Ownership", desc: "You should own your pages, ad accounts and content." },
      { title: "Contract terms", desc: "Clear notice periods and what happens if you leave." },
      { title: "Local knowledge", desc: "Content in Sinhala, Tamil and English for your audience." },
    ],
    packages: [
      { name: "Starter", bestFor: "Small businesses starting on social media", items: ["Monthly posts", "Page management", "Basic boosting"] },
      { name: "Growth", bestFor: "Businesses that want regular enquiries", items: ["Posts and short videos", "Meta and TikTok ads", "Remarketing", "Monthly report"] },
      { name: "Dominate", bestFor: "Brands running ongoing campaigns", items: ["Full content production", "Multi-platform ads", "Lead generation", "Strategy calls"] },
    ],
    process: [
      { step: "Free review", desc: "We look at your pages, ads and competitors." },
      { step: "Plan", desc: "A content and ad plan with clear goals." },
      { step: "Launch", desc: "Content and campaigns go live." },
      { step: "Report", desc: "Monthly reports on enquiries and costs." },
    ],
    faqs: [
      { q: "How do I choose a social media marketing company in Sri Lanka?", a: "Compare what is included, who handles ads, how results are reported, and whether you own your accounts and content." },
      { q: "Is the ad budget included in the package?", a: "Usually not. Agency fees and ad spend are separate. Ask every company to show both clearly." },
      { q: "Should I hire a freelancer or an agency?", a: "Freelancers can suit small needs. An agency is better when you need content, ads, video and reporting together." },
      { q: "What results should I expect?", a: "Expect clear reporting on reach, messages and enquiries. Be cautious of companies promising guaranteed sales." },
      { q: "What does Buzz Connect offer?", a: "Content, Meta and TikTok ads, remarketing, findit.lk promotion and lead follow-up. See our social media packages page for details." },
    ],
    related: [
      { label: "Social media packages Sri Lanka", to: "/social-media-packages-sri-lanka" },
      { label: "Social media agency Sri Lanka", to: "/social-media-agency-sri-lanka" },
      { label: "Social media management Sri Lanka", to: "/social-media-management-sri-lanka" },
      { label: "Best social media marketing company", to: "/best-social-media-marketing-company-sri-lanka" },
      { label: "Social media marketing cost", to: "/social-media-marketing-cost-sri-lanka" },
      { label: "Social media campaigns Sri Lanka", to: "/social-media-campaigns-sri-lanka" },
    ],
    waText: "Hi Buzz Connect, I am comparing social media marketing companies.",
    serviceType: "Social Media Marketing",
  },
];

export const moneyPageBySlug = (slug: string) => moneyServicePages.find((p) => p.slug === slug);

/** Links added to existing hub pages, keyed by hub path. */
export const moneyLinksForHub = (hubPath: string) =>
  moneyServicePages.filter((p) => p.hub.to === hubPath).map((p) => ({ label: p.h1, to: `/${p.slug}` }));
