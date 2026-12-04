// Extra editorial content for money service pages (no prices, no unverified claims).
// Kept apart from moneyServicePages.ts so the static SEO parser format stays unchanged.
import type { MoneyLink } from "./moneyServicePages";

export interface MoneyExtras {
  takeaways: string[];
  whoFor: string[];
  checklist: string[];
  compare: { heading: string; cols: [string, string, string]; rows: [string, string, string][] };
  faqs: { q: string; a: string }[];
  guides: MoneyLink[];
}

const webGuides: MoneyLink[] = [
  { label: "Website design guide for Sri Lanka", to: "/website-design-guide-sri-lanka" },
  { label: "How to choose a website design company", to: "/best-website-design-company-sri-lanka" },
  { label: "How SEO works in Sri Lanka", to: "/how-seo-works-sri-lanka" },
];
const seoGuides: MoneyLink[] = [
  { label: "How SEO works in Sri Lanka", to: "/how-seo-works-sri-lanka" },
  { label: "SEO cost in Sri Lanka", to: "/seo-cost-sri-lanka" },
  { label: "SEO vs paid ads", to: "/seo-vs-paid-ads-sri-lanka" },
  { label: "Why SEO matters", to: "/seo-why-it-matters-sri-lanka" },
];
const smsGuides: MoneyLink[] = [
  { label: "SMS marketing in Sri Lanka", to: "/sms-marketing-in-sri-lanka" },
  { label: "Email vs SMS vs WhatsApp marketing", to: "/email-vs-sms-vs-whatsapp-marketing-sri-lanka" },
  { label: "Choosing an SMS marketing company", to: "/best-sms-marketing-company-sri-lanka" },
];
const socialGuides: MoneyLink[] = [
  { label: "How social media marketing works", to: "/how-social-media-marketing-works-sri-lanka" },
  { label: "Social media marketing cost in Sri Lanka", to: "/social-media-marketing-cost-sri-lanka" },
  { label: "Social media marketing complete guide", to: "/social-media-marketing-sri-lanka-complete-guide-2026" },
  { label: "How to choose a digital marketing agency", to: "/how-to-choose-digital-marketing-agency-sri-lanka" },
];

const webChecklist = [
  "Will I own the domain, hosting account and website files?",
  "Is the site built mobile-first and tested on phones?",
  "Are titles, descriptions, sitemap and Search Console set up before launch?",
  "Who writes the content and supplies the photos?",
  "What support is included after launch, and how are changes billed?",
];

export const moneyExtras: Record<string, MoneyExtras> = {
  "web-development-company-sri-lanka": {
    takeaways: [
      "A web development company plans, designs, builds and launches your website or web system.",
      "Choose based on your goal: enquiries, online sales, bookings or internal tools.",
      "Ask who owns the domain, hosting and code before you sign.",
      "Buzz Connect builds sites with WhatsApp, call and SEO set up from day one.",
    ],
    whoFor: ["Businesses replacing an old or slow website", "Companies that need custom forms, bookings or dashboards", "Brands launching a new product or service", "Businesses that want enquiries from Google, not just a brochure site"],
    checklist: webChecklist,
    compare: {
      heading: "Website builder vs freelancer vs web development company",
      cols: ["DIY website builder", "Freelancer", "Web development company"],
      rows: [
        ["Design and planning done by you", "Depends on the person", "Planned around your sales goals"],
        ["Limited custom features", "Varies by skill", "Custom features and integrations"],
        ["SEO left to you", "Sometimes included", "SEO structure set up at launch"],
        ["Support from the platform only", "Depends on availability", "Team support after launch"],
      ],
    },
    faqs: [
      { q: "What is the difference between web design and web development?", a: "Web design is how the site looks and feels. Web development is building it so it works: pages, forms, integrations and speed. Most businesses need both." },
      { q: "Can you redesign my existing website without losing Google rankings?", a: "Yes, if old URLs are kept or redirected, and titles and content are carried over. We plan this before any redesign." },
      { q: "Do you build websites in Sinhala and Tamil?", a: "Yes. Pages can be built in English, Sinhala, Tamil or a mix, depending on your customers." },
    ],
    guides: webGuides,
  },
  "web-design-packages-sri-lanka": {
    takeaways: [
      "Web design packages group pages, features and support into fixed levels.",
      "Compare packages by number of pages, features, SEO setup and support, not only by price.",
      "Starter suits a simple online presence; larger packages suit lead generation or online stores.",
      "All Buzz Connect packages are quoted on request based on your needs.",
    ],
    whoFor: ["New businesses needing a first website", "Small businesses moving from a Facebook page to a website", "Service companies wanting more enquiries", "Shops planning to sell online"],
    checklist: webChecklist,
    compare: {
      heading: "How the three package levels differ",
      cols: ["Starter", "Growth", "Dominate"],
      rows: [
        ["Up to 5 pages", "Up to 15 pages", "Custom scope"],
        ["Basic on-page SEO", "SEO setup and Search Console", "Full SEO structure"],
        ["Contact form and WhatsApp", "Service and location pages", "Ecommerce or custom features"],
      ],
    },
    faqs: [
      { q: "Which web design package should I choose?", a: "Choose Starter for a simple presence, Growth if you want enquiries from Google, and Dominate for online stores or custom systems. We can recommend one after a short call." },
      { q: "Can I upgrade my package later?", a: "Yes. Sites can grow with new pages and features when your business needs them." },
      { q: "Is content writing included?", a: "We can write or improve your content. Tell us what you have and we include it in your quote." },
    ],
    guides: webGuides,
  },
  "ecommerce-website-development-sri-lanka": {
    takeaways: [
      "An ecommerce website lets customers browse, order and pay online.",
      "Key parts are product pages, cart, checkout, payments, delivery options and an admin panel.",
      "Plan product categories and delivery areas before design starts.",
      "Buzz Connect builds stores and can promote them with social, email and SMS campaigns.",
    ],
    whoFor: ["Retail shops starting to sell online", "Brands selling through Facebook or Instagram that want their own store", "Wholesalers taking repeat orders", "Businesses adding online ordering to an existing site"],
    checklist: [
      "Which payment methods do my customers prefer, including cash on delivery?",
      "How will delivery charges and areas be calculated?",
      "Can my team add products and manage orders without a developer?",
      "Are product pages set up to appear in Google search?",
      "How will I bring traffic to the store after launch?",
    ],
    compare: {
      heading: "Selling on social media vs your own ecommerce website",
      cols: ["Social media selling", "Marketplace", "Own ecommerce website"],
      rows: [
        ["Orders handled in chat", "Platform rules and fees", "Your own checkout and rules"],
        ["Hard to show full catalogue", "Shared with competitors", "Full catalogue under your brand"],
        ["No search visibility", "Search inside the marketplace", "Can rank in Google"],
        ["Customer data stays in inbox", "Limited customer data", "You own customer and order data"],
      ],
    },
    faqs: [
      { q: "Can my online store accept cash on delivery?", a: "Yes, cash on delivery can be offered alongside online payments." },
      { q: "Can I manage products and orders myself?", a: "Yes. You get an admin area to add products, update stock and manage orders, with training." },
      { q: "How do I get sales after the store launches?", a: "Through SEO, social media ads, remarketing and email or SMS to opted-in customers. We can plan this with your store." },
    ],
    guides: [...webGuides.slice(0, 2), { label: "Ecommerce email marketing", to: "/ecommerce-email-marketing-sales-sri-lanka" }],
  },
  "website-cost-sri-lanka": {
    takeaways: [
      "Website cost in Sri Lanka depends on pages, design, features, content and ongoing support.",
      "Ecommerce, bookings and custom systems cost more than simple brochure sites.",
      "Domain, hosting and maintenance are ongoing costs to budget for.",
      "Buzz Connect gives a written quote after understanding your needs.",
    ],
    whoFor: ["Business owners budgeting for a new website", "Companies comparing quotes from several agencies", "Startups planning a launch", "Businesses deciding between a redesign and a new build"],
    checklist: [
      "Is the quote for a fixed scope, and what counts as extra work?",
      "Are domain, hosting and SSL included or separate?",
      "Who pays for themes, plugins or paid tools?",
      "What does yearly maintenance cost?",
      "Is SEO setup included or quoted separately?",
    ],
    compare: {
      heading: "What changes the cost of a website",
      cols: ["Factor", "Lower cost", "Higher cost"],
      rows: [
        ["Pages", "A few core pages", "Many service, location or product pages"],
        ["Design", "Adapted template", "Fully custom design"],
        ["Features", "Contact form and WhatsApp", "Ecommerce, bookings, portals"],
        ["Content", "You supply text and photos", "Copywriting and photography included"],
      ],
    },
    faqs: [
      { q: "Why do website quotes vary so much?", a: "Quotes include different scopes: pages, design, features, content and support. Compare what is included, not only the total." },
      { q: "Are there yearly costs after the website is built?", a: "Usually yes: domain renewal, hosting and optional maintenance or updates." },
      { q: "Does a new website include SEO?", a: "Basic on-page setup should be included. Ongoing SEO to grow rankings is a separate service; see our SEO packages page." },
    ],
    guides: webGuides,
  },
  "web-design-colombo": {
    takeaways: [
      "Colombo businesses compete hard online, so the website must load fast and convert visitors.",
      "Local SEO helps you appear for searches like 'near me' and Colombo area names.",
      "A Google Business Profile linked to your website supports local visibility.",
      "Buzz Connect works with Colombo businesses on design, SEO and campaigns.",
    ],
    whoFor: ["Colombo shops, clinics, salons and restaurants", "Professional services such as law, accounting and consulting", "Real estate and property businesses", "Businesses serving Colombo suburbs"],
    checklist: [...webChecklist.slice(0, 3), "Will the site include pages for the Colombo areas I serve?", "Will my Google Business Profile be linked and consistent?"],
    compare: {
      heading: "Local website vs generic website",
      cols: ["Area", "Generic website", "Local Colombo website"],
      rows: [
        ["Search targeting", "Broad terms only", "Colombo and area-based searches"],
        ["Contact", "Contact form only", "Click-to-call, WhatsApp and map"],
        ["Trust", "Few local signals", "Address, area pages and local reviews"],
      ],
    },
    faqs: [
      { q: "Do I need a Colombo office to rank for Colombo searches?", a: "A real address helps for map results. Service-area businesses can still rank with clear area pages and a properly set up Google Business Profile." },
      { q: "Can you meet in person in Colombo?", a: "Contact us on WhatsApp and we will arrange a call or meeting that suits you." },
      { q: "Do you serve businesses outside Colombo?", a: "Yes. We work with businesses across Sri Lanka." },
    ],
    guides: webGuides,
  },
  "seo-agency-sri-lanka": {
    takeaways: [
      "An SEO agency helps your website appear higher in Google for searches your customers use.",
      "Good SEO covers technical fixes, on-page content, local listings and links.",
      "Results build over months, not days; be careful of guaranteed rankings.",
      "Buzz Connect focuses on searches that bring enquiries, with monthly reporting.",
    ],
    whoFor: ["Businesses getting few enquiries from Google", "Companies whose competitors appear above them", "Websites that lost rankings after a redesign", "Businesses wanting to reduce reliance on paid ads"],
    checklist: [
      "Which keywords will you target, and why will they bring buyers?",
      "What will you change on my site each month?",
      "How will results be reported: positions, clicks and enquiries?",
      "What link building methods do you use?",
      "Who owns the content and accounts if we stop working together?",
    ],
    compare: {
      heading: "SEO agency vs Google Ads",
      cols: ["Area", "SEO", "Google Ads"],
      rows: [
        ["Payment", "Monthly service fee", "Pay per click plus management"],
        ["Speed", "Builds over months", "Traffic as soon as ads run"],
        ["When you stop", "Rankings can last", "Traffic stops"],
        ["Best for", "Long-term enquiries", "Quick tests and promotions"],
      ],
    },
    faqs: [
      { q: "Can an SEO agency guarantee the number one position?", a: "No honest agency can guarantee rankings because Google controls results. Look for a clear plan and transparent reporting instead." },
      { q: "Do you do local SEO for Google Maps?", a: "Yes. Google Business Profile setup and optimisation is part of our SEO work." },
      { q: "Will SEO help me appear in AI search answers?", a: "Clear, accurate, well-structured content with FAQs and schema makes it easier for Google and AI tools to understand and cite your pages." },
    ],
    guides: seoGuides,
  },
  "seo-packages-sri-lanka": {
    takeaways: [
      "SEO packages bundle research, on-page work, content, links and reporting at set levels.",
      "Pick a package based on how competitive your searches are and how many areas you serve.",
      "Check exactly what work is done each month.",
      "Buzz Connect SEO packages are quoted on request.",
    ],
    whoFor: ["Local businesses targeting a few key searches", "Companies competing across a city or category", "National brands in competitive markets", "New websites that need a strong start"],
    checklist: [
      "How many keywords and pages are covered?",
      "Is new content included each month?",
      "Is Google Business Profile included?",
      "What reports will I receive and how often?",
      "Is there a minimum contract period?",
    ],
    compare: {
      heading: "How the three SEO package levels differ",
      cols: ["Starter", "Growth", "Dominate"],
      rows: [
        ["Keyword research and on-page SEO", "Plus new service and location pages", "Plus content clusters"],
        ["Google Business Profile", "Technical SEO fixes", "Link building and PR"],
        ["Monthly report", "Search Console tracking", "Competitor monitoring and strategy calls"],
      ],
    },
    faqs: [
      { q: "Which SEO package is right for my business?", a: "Starter suits local businesses with a few key searches. Growth suits city or category competition. Dominate suits competitive national searches." },
      { q: "Can I combine an SEO package with a new website?", a: "Yes. Building SEO into a new site from the start is often the most efficient approach." },
      { q: "What happens to my rankings if I stop SEO?", a: "Rankings may hold for a while, but competitors keep improving, so positions can drop over time." },
    ],
    guides: seoGuides,
  },
  "sms-gateway-sri-lanka": {
    takeaways: [
      "An SMS gateway lets your software send SMS automatically, such as alerts, OTPs and reminders.",
      "It connects to your website, app or system through an API.",
      "Transactional messages and marketing messages follow different rules.",
      "Buzz Connect helps you set up messaging for your systems and campaigns.",
    ],
    whoFor: ["Online stores sending order and delivery updates", "Apps needing OTP verification", "Clinics, salons and services sending appointment reminders", "Finance and education providers sending account or exam alerts"],
    checklist: [
      "Do you provide API documentation and test access?",
      "Can I use a branded sender name?",
      "Will I get delivery reports for each message?",
      "How are opt-outs handled for marketing messages?",
      "What support is available if messages fail?",
    ],
    compare: {
      heading: "SMS gateway vs bulk SMS campaigns",
      cols: ["Area", "SMS gateway (API)", "Bulk SMS campaign"],
      rows: [
        ["Trigger", "Sent automatically by your system", "Sent to a list at a set time"],
        ["Typical use", "OTPs, alerts, reminders", "Promotions and announcements"],
        ["Setup", "Developer integration", "Upload list and message"],
      ],
    },
    faqs: [
      { q: "Do I need a developer to use an SMS gateway?", a: "Usually yes, to connect the API to your website or system. We can guide your developer or help with integration." },
      { q: "Can I send marketing SMS through a gateway?", a: "Yes, but only to people who agreed to receive messages, with a clear way to opt out." },
      { q: "Is SMS still effective when people use WhatsApp?", a: "SMS works on every phone without an app or data, which makes it reliable for alerts and OTPs." },
    ],
    guides: smsGuides,
  },
  "bulk-sms-sri-lanka": {
    takeaways: [
      "Bulk SMS sends one message to many opted-in customers at once.",
      "Short messages with one clear action and a branded sender name work best.",
      "Always include an opt-out and only message people who agreed.",
      "Buzz Connect writes, sends and reports on bulk SMS campaigns.",
    ],
    whoFor: ["Retailers announcing sales and new arrivals", "Restaurants sharing offers", "Schools and institutes sending notices", "Event organisers sending reminders"],
    checklist: [
      "Is my contact list opted in?",
      "Can I use my brand name as the sender?",
      "Will you help write the message?",
      "Do I get a delivery report after sending?",
      "How are opt-out requests handled?",
    ],
    compare: {
      heading: "Bulk SMS vs email vs WhatsApp campaigns",
      cols: ["Channel", "Best for", "Watch out for"],
      rows: [
        ["Bulk SMS", "Short, urgent offers and reminders", "Limited characters, no images"],
        ["Email", "Detailed offers with images and links", "Can land in promotions folders"],
        ["WhatsApp", "Conversations and follow-up", "Contacts must save or accept messages"],
      ],
    },
    faqs: [
      { q: "How long should a bulk SMS be?", a: "Keep it to one short message with your brand name, the offer and one action, such as call or visit a link." },
      { q: "When is the best time to send bulk SMS?", a: "Usually during business hours close to when customers can act. We test timing for your audience." },
      { q: "Can I send bulk SMS in Sinhala or Tamil?", a: "Yes. Unicode messages in Sinhala and Tamil are supported, though they use fewer characters per message." },
    ],
    guides: smsGuides,
  },
  "social-media-marketing-companies-sri-lanka": {
    takeaways: [
      "Compare social media marketing companies by services, ad management, reporting and ownership.",
      "Agency fees and ad budget are separate; ask for both clearly.",
      "Avoid companies promising guaranteed sales or followers.",
      "Buzz Connect combines content, ads, remarketing and lead follow-up.",
    ],
    whoFor: ["Businesses switching from a freelancer to an agency", "Brands starting paid social advertising", "Companies wanting leads, not only likes", "Businesses needing Sinhala, Tamil and English content"],
    checklist: [
      "Will I own my pages, ad accounts and content?",
      "Who creates the videos and designs?",
      "How often will you report, and what will reports show?",
      "Is the ad budget included or separate?",
      "What is the notice period if I want to stop?",
    ],
    compare: {
      heading: "Freelancer vs in-house vs social media company",
      cols: ["Freelancer", "In-house staff", "Social media company"],
      rows: [
        ["Lower cost, limited time", "Salary and training costs", "Team cost shared across skills"],
        ["Usually one skill", "Depends on hire", "Content, ads, video and reporting"],
        ["Cover depends on one person", "Cover during leave is hard", "Team cover"],
      ],
    },
    faqs: [
      { q: "What questions should I ask a social media company before hiring?", a: "Ask about ownership of accounts, who creates content, how ads are managed, what reports show and the contract notice period." },
      { q: "Do social media companies run TikTok ads too?", a: "Many do. Buzz Connect runs Meta and TikTok campaigns with remarketing." },
      { q: "How quickly will I see results?", a: "Ads can bring messages soon after launch; organic growth takes longer. Ask for monthly reports on enquiries and costs." },
    ],
    guides: socialGuides,
  },
  "digital-marketing-agency-sri-lanka": {
    takeaways: ["A digital marketing agency runs all your online channels under one plan.", "Judge agencies by enquiries and sales, not only likes and reach.", "Keep ownership of your ad accounts and pages.", "Buzz Connect combines social, SEO, ads and direct marketing."],
    whoFor: ["Businesses tired of managing several suppliers", "Companies launching a new product or branch", "Brands that need leads, not just posts", "Teams that want one monthly report across channels"],
    checklist: ["Who owns the ad accounts, pages and content?", "Is ad budget separate from the management fee?", "Which results are reported, and how often?", "Who writes and approves the content?", "What happens if you want to change or stop the plan?"],
    compare: { heading: "In-house vs freelancer vs digital marketing agency", cols: ["In-house staff", "Freelancer", "Digital marketing agency"], rows: [["Salary, training and tools to cover", "Usually one skill", "Strategy, design, ads and reporting together"], ["Stops when someone leaves", "Limited backup", "Team cover and documented process"], ["Hard to cover every channel", "Depends on the person", "Social, SEO, ads, SMS and email from one plan"]] },
    faqs: [],
    guides: [{"label": "How to choose a digital marketing agency", "to": "/how-to-choose-digital-marketing-agency-sri-lanka"}, {"label": "Digital marketing cost in Sri Lanka", "to": "/digital-marketing-cost-sri-lanka"}, {"label": "Digital marketing trends in Sri Lanka", "to": "/digital-marketing-trends-sri-lanka"}],
  },
  "digital-marketing-services-sri-lanka": {
    takeaways: ["Digital marketing services are the separate channels that bring customers online.", "Search channels catch buyers who are already looking.", "Social and video build awareness and trust.", "SMS and email bring back customers you already have."],
    whoFor: ["Businesses choosing their first channel", "Companies adding a new service to an existing plan", "Marketing managers who need extra hands", "Owners comparing in-house and outsourced work"],
    checklist: ["Who owns the ad accounts, pages and content?", "Is ad budget separate from the management fee?", "Which results are reported, and how often?", "Who writes and approves the content?", "What happens if you want to change or stop the plan?"],
    compare: { heading: "Which service fits which goal", cols: ["Goal", "Best services", "Typical first step"], rows: [["Get found by buyers", "SEO, Google Ads, Google Business Profile", "Keyword and competitor review"], ["Build awareness", "Social media, video, influencers", "Content plan and test campaign"], ["Bring back customers", "SMS, email, remarketing", "Opted-in contact list setup"]] },
    faqs: [],
    guides: [{"label": "How to choose a digital marketing agency", "to": "/how-to-choose-digital-marketing-agency-sri-lanka"}, {"label": "Digital marketing cost in Sri Lanka", "to": "/digital-marketing-cost-sri-lanka"}, {"label": "Digital marketing trends in Sri Lanka", "to": "/digital-marketing-trends-sri-lanka"}],
  },
  "digital-marketing-packages-sri-lanka": {
    takeaways: ["Packages make monthly scope easy to compare.", "Ad budget is normally separate from the package.", "Start smaller, then scale what works.", "All Buzz Connect packages are price on request."],
    whoFor: ["Small businesses wanting a predictable monthly plan", "Growing companies adding ads and SEO", "Brands running campaigns across Sri Lanka"],
    checklist: ["Who owns the ad accounts, pages and content?", "Is ad budget separate from the management fee?", "Which results are reported, and how often?", "Who writes and approves the content?", "What happens if you want to change or stop the plan?"],
    compare: { heading: "Starter vs Growth vs Dominate", cols: ["Starter", "Growth", "Dominate"], rows: [["Consistent posting", "Posting plus video", "Full content and SEO cluster"], ["One ad campaign", "Meta and Google ads", "Multi-channel campaigns"], ["Monthly report", "Enquiry tracking", "Monthly strategy call"]] },
    faqs: [],
    guides: [{"label": "How to choose a digital marketing agency", "to": "/how-to-choose-digital-marketing-agency-sri-lanka"}, {"label": "Digital marketing cost in Sri Lanka", "to": "/digital-marketing-cost-sri-lanka"}, {"label": "Digital marketing trends in Sri Lanka", "to": "/digital-marketing-trends-sri-lanka"}],
  },
  "digital-marketing-agency-colombo": {
    takeaways: ["Colombo is highly competitive, so local targeting matters.", "Maps visibility and area-targeted ads work best together.", "Pages for each area must reflect places you really serve.", "Work runs over calls and WhatsApp."],
    whoFor: ["Shops, clinics and restaurants serving nearby customers", "Service businesses covering Colombo areas", "Brands opening a new Colombo branch"],
    checklist: ["Who owns the ad accounts, pages and content?", "Is ad budget separate from the management fee?", "Which results are reported, and how often?", "Who writes and approves the content?", "What happens if you want to change or stop the plan?"],
    compare: { heading: "Local tactics for Colombo businesses", cols: ["Tactic", "What it does", "Best for"], rows: [["Google Business Profile", "Appears in Maps and local results", "Walk-in and call businesses"], ["Area-targeted ads", "Shows ads only around your location", "Promotions and launches"], ["Local landing pages", "Ranks for area searches", "Multi-area service businesses"]] },
    faqs: [],
    guides: [{"label": "How to choose a digital marketing agency", "to": "/how-to-choose-digital-marketing-agency-sri-lanka"}, {"label": "Digital marketing cost in Sri Lanka", "to": "/digital-marketing-cost-sri-lanka"}, {"label": "Digital marketing trends in Sri Lanka", "to": "/digital-marketing-trends-sri-lanka"}, {"label": "Web design Colombo", "to": "/web-design-colombo"}],
  },
  "content-marketing-sri-lanka": {
    takeaways: ["Content answers customer questions before they contact you.", "Clear answers help Google and AI assistants quote you.", "One article can feed many social posts.", "Every piece is approved before publishing."],
    whoFor: ["Businesses with complex or high-value services", "Brands wanting long-term Google traffic", "Companies that want to appear in AI answers"],
    checklist: ["Is the topic list based on real searches?", "Who checks facts and approves content?", "Will content link to your service pages?", "How often are older pages updated?"],
    compare: { heading: "Ads vs content marketing", cols: ["Paid ads", "Content marketing", "Best use"], rows: [["Stops when budget stops", "Keeps working for months", "Use both together"], ["Fast results", "Slower start, compounding", "Ads for launches, content for long term"], ["Pay per click or view", "Pay to create once", "Content lowers long-term cost per lead"]] },
    faqs: [],
    guides: [{"label": "How SEO works in Sri Lanka", "to": "/how-seo-works-sri-lanka"}, {"label": "SEO vs paid ads", "to": "/seo-vs-paid-ads-sri-lanka"}, {"label": "Rank number one on Google", "to": "/rank-number-one-google-sri-lanka"}],
  },
  "influencer-marketing-sri-lanka": {
    takeaways: ["Creators borrow trust their followers already give them.", "Audience fit matters more than follower count.", "Sponsored content should be disclosed.", "Boosting creator posts extends their reach."],
    whoFor: ["Consumer brands launching products", "Restaurants, fashion and beauty brands", "Events needing quick awareness"],
    checklist: ["Where is the creator's audience located?", "Is engagement real and relevant?", "Is disclosure required in the brief?", "Can you reuse the content in ads?"],
    compare: { heading: "Brand ads vs influencer content", cols: ["Brand ads", "Influencer content", "Best use"], rows: [["Your voice", "A trusted third-party voice", "Combine for launches"], ["Full control", "Creator style, approved by you", "Creator posts as ads"], ["Paid reach", "Organic plus paid reach", "Test small, then scale"]] },
    faqs: [],
    guides: [{"label": "How social media marketing works", "to": "/how-social-media-marketing-works-sri-lanka"}, {"label": "Social media marketing cost", "to": "/social-media-marketing-cost-sri-lanka"}, {"label": "TikTok marketing Sri Lanka", "to": "/tiktok-marketing-sri-lanka"}],
  },
  "video-production-sri-lanka": {
    takeaways: ["Video is the main format on every social platform.", "The first seconds decide whether people watch.", "One shoot can produce many ad versions.", "Scripts are approved before filming."],
    whoFor: ["Brands needing regular reels", "Businesses running video ads", "Companies needing a corporate or profile video"],
    checklist: ["Who writes and approves the script?", "Which formats and sizes are delivered?", "Are music and footage licensed?", "How many revision rounds are included?"],
    compare: { heading: "Phone video vs professional production", cols: ["Phone video", "Professional production", "Best use"], rows: [["Fast and cheap", "Planned and polished", "Phone for daily posts"], ["Inconsistent quality", "Consistent brand look", "Professional for ads and profiles"], ["Limited editing", "Editing, subtitles and motion", "Mix both in your plan"]] },
    faqs: [],
    guides: [{"label": "Video editing Sri Lanka", "to": "/video-editing-sri-lanka"}, {"label": "Animated video creation", "to": "/animated-video-creation-sri-lanka"}, {"label": "Social media content creation", "to": "/social-media-content-creation-sri-lanka"}],
  },
  "product-photography-sri-lanka": {
    takeaways: ["Product photos are judged before descriptions are read.", "Consistent backgrounds make stores look trustworthy.", "Lifestyle photos help ads stand out.", "Every image is edited for its platform."],
    whoFor: ["Online stores and marketplace sellers", "Restaurants updating menus and delivery apps", "Brands running social media ads"],
    checklist: ["How many products and angles are needed?", "White background, lifestyle or both?", "Which sizes do your platforms require?", "Is editing included?"],
    compare: { heading: "Phone photos vs professional product photography", cols: ["Phone photos", "Professional photography", "Best use"], rows: [["Uneven lighting", "Controlled lighting", "Professional for store and ads"], ["Different backgrounds", "Consistent style", "Brand catalogue"], ["Little editing", "Retouched and colour-corrected", "Ad creatives"]] },
    faqs: [],
    guides: [{"label": "Ecommerce website development", "to": "/ecommerce-website-development-sri-lanka"}, {"label": "Photo editing Sri Lanka", "to": "/photo-editing-sri-lanka"}, {"label": "Social media post design", "to": "/social-media-post-design-sri-lanka"}],
  },
  "ai-marketing-sri-lanka": {
    takeaways: ["AI speeds up research, content and ad testing.", "People still set strategy and check accuracy.", "Customers now ask ChatGPT and Gemini for recommendations.", "AI search visibility needs clear, trustworthy pages."],
    whoFor: ["Businesses wanting faster campaign testing", "Brands that want to appear in AI answers", "Teams producing a lot of content"],
    checklist: ["Is AI output reviewed by people?", "How is your data handled?", "Does the plan include AI search visibility?", "How are results measured?"],
    compare: { heading: "Traditional vs AI-assisted marketing", cols: ["Traditional", "AI-assisted", "What stays human"], rows: [["Fewer ad versions tested", "Many versions tested quickly", "Brand voice"], ["Manual research", "Faster research and summaries", "Strategy"], ["Google search only", "Google plus AI assistants", "Fact-checking"]] },
    faqs: [],
    guides: [{"label": "AI SEO Sri Lanka", "to": "/ai-seo-sri-lanka"}, {"label": "Answer engine optimization", "to": "/answer-engine-optimization-sri-lanka"}, {"label": "AI visibility check", "to": "/ai-visibility-check"}],
  },
  "media-buying-sri-lanka": {
    takeaways: ["Media buying decides where your ad budget goes.", "Each channel needs enough budget to learn.", "Shift money weekly towards what brings enquiries.", "You see spend per channel in every report."],
    whoFor: ["Brands running campaigns on several platforms", "Businesses spending on ads without clear results", "Launches that need reach quickly"],
    checklist: ["Who owns the ad accounts?", "How is budget split between channels?", "How often is budget re-balanced?", "Is the management fee separate from spend?"],
    compare: { heading: "Single platform vs planned media buying", cols: ["Single platform", "Planned media buying", "Benefit"], rows: [["One audience", "Reach across channels", "More of your market"], ["Rising costs as audience tires", "Spread frequency", "Lower wasted spend"], ["One report", "Comparable reports per channel", "Clear budget decisions"]] },
    faqs: [],
    guides: [{"label": "Programmatic advertising", "to": "/programmatic-advertising-sri-lanka"}, {"label": "Advertising cost Sri Lanka", "to": "/advertising-cost-sri-lanka"}, {"label": "Online vs traditional advertising", "to": "/online-vs-traditional-advertising-sri-lanka"}],
  },
};
