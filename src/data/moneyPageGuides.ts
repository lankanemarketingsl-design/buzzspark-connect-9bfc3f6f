// Long-form guide sections for money service pages, written around Sri Lanka search terms
// (Semrush lk research, Dec 2026). No prices, results or testimonials; contextual internal links only.
import type { MoneyLink } from "./moneyServicePages";

export interface GuideBlock { h: string; p: string[]; links?: MoneyLink[] }
export interface MoneyGuide { heading: string; alsoSearched: string[]; blocks: GuideBlock[] }

const L = (label: string, to: string): MoneyLink => ({ label, to });

export const moneyGuides: Record<string, MoneyGuide> = {
  "web-development-company-sri-lanka": {
    heading: "Web development in Sri Lanka: a practical guide",
    alsoSearched: ["web development sri lanka", "web development company in sri lanka", "website development sri lanka", "web design sri lanka"],
    blocks: [
      { h: "What a web development company actually delivers", p: ["Web development covers everything needed to make a website work: page structure, responsive layouts, forms, integrations, speed, security and the setup that lets Google read your pages.", "For most Sri Lankan businesses the goal is simple: turn visitors into calls, WhatsApp messages or orders. A good development partner plans the site around that goal, not just around how it looks."], links: [L("Website design Sri Lanka", "/website-design-sri-lanka"), L("Web design packages", "/web-design-packages-sri-lanka")] },
      { h: "Types of websites we build", p: ["Business and service websites with clear service pages and contact options. Lead generation sites with forms and WhatsApp routing. Online stores with product catalogues and checkout. Custom web systems such as booking forms, portals and dashboards.", "If you are selling online, see our ecommerce page; if you serve a city area, local pages help you appear in nearby searches."], links: [L("Ecommerce website development", "/ecommerce-website-development-sri-lanka"), L("Web design Colombo", "/web-design-colombo")] },
      { h: "Technology choices, explained simply", p: ["The right platform depends on who will update the site and what it must do. Content-managed sites suit teams that edit pages often. Custom-built sites suit businesses that need special features, high speed or integrations with other systems.", "Whatever is used, you should own the domain, hosting access and content so you are never locked in."] },
      { h: "Built to be found on Google and AI search", p: ["A fast, mobile-first site with clean headings, descriptive titles, a sitemap and structured data is easier for Google and AI assistants to understand. These basics are set up before launch.", "Ongoing SEO, such as new content and links, is a separate service that grows rankings over time."], links: [L("SEO agency Sri Lanka", "/seo-agency-sri-lanka"), L("SEO packages", "/seo-packages-sri-lanka"), L("How SEO works", "/how-seo-works-sri-lanka")] },
      { h: "Budgeting for a new website", p: ["Cost depends on pages, design, features, content and support. Comparing quotes by scope, not total alone, avoids surprises later."], links: [L("Website cost in Sri Lanka", "/website-cost-sri-lanka")] },
    ],
  },
  "web-design-packages-sri-lanka": {
    heading: "How to choose a web design package in Sri Lanka",
    alsoSearched: ["web design packages sri lanka", "website packages sri lanka", "web design sri lanka", "website design packages"],
    blocks: [
      { h: "Why packages make comparing easier", p: ["Packages group pages, features and support into clear levels, so you can compare like with like. Instead of comparing totals, compare what each level includes and what your business needs in the next year."] },
      { h: "Matching the package to your goal", p: ["Need to look professional and be contactable? A small site with WhatsApp and call buttons is enough. Want enquiries from Google? You need service pages, location pages and SEO setup. Selling products? You need ecommerce features and an admin panel."], links: [L("Ecommerce website development", "/ecommerce-website-development-sri-lanka"), L("Web development company", "/web-development-company-sri-lanka")] },
      { h: "What should be in every package", p: ["Mobile-friendly design, fast loading, SSL security, clear calls to action, basic on-page SEO, a sitemap and Search Console setup. These are the foundations for being found and contacted."], links: [L("SEO packages Sri Lanka", "/seo-packages-sri-lanka")] },
      { h: "Common package mistakes to avoid", p: ["Choosing on looks alone, ignoring who owns the domain, skipping content planning and forgetting yearly renewals. Ask for a written scope before you start."], links: [L("Website cost in Sri Lanka", "/website-cost-sri-lanka"), L("How to choose a website design company", "/best-website-design-company-sri-lanka")] },
    ],
  },
  "ecommerce-website-development-sri-lanka": {
    heading: "Ecommerce website development in Sri Lanka: what to plan",
    alsoSearched: ["ecommerce website development sri lanka", "ecommerce website sri lanka", "online store sri lanka", "ecommerce web design sri lanka"],
    blocks: [
      { h: "The parts of a working online store", p: ["Product and category pages, search and filters, cart and checkout, payment options, delivery settings, order emails or SMS, and an admin area to manage stock and orders.", "Each part should be tested on mobile, because most shoppers in Sri Lanka browse on their phones."] },
      { h: "Payments and delivery", p: ["Offer the methods your customers trust, including card payments and cash on delivery. Set delivery areas and charges clearly so customers know the total before they order."] },
      { h: "Product pages that rank and sell", p: ["Unique product titles and descriptions, clear photos, prices, availability and FAQs help both shoppers and Google. Category pages can target broader searches such as product type plus Sri Lanka."], links: [L("SEO agency Sri Lanka", "/seo-agency-sri-lanka")] },
      { h: "Getting sales after launch", p: ["A store needs traffic. Combine SEO with social media ads, remarketing to past visitors, and email or SMS to customers who opted in. Order updates by SMS also reduce 'where is my order' calls."], links: [L("Social media packages", "/social-media-packages-sri-lanka"), L("Bulk SMS Sri Lanka", "/bulk-sms-sri-lanka"), L("SMS gateway for order alerts", "/sms-gateway-sri-lanka"), L("Email marketing", "/email-marketing")] },
    ],
  },
  "website-cost-sri-lanka": {
    heading: "Website cost in Sri Lanka: what you are really paying for",
    alsoSearched: ["website cost sri lanka", "website price sri lanka", "how much does a website cost in sri lanka", "web design price sri lanka"],
    blocks: [
      { h: "One-time costs", p: ["Planning, design, development, content writing, photography and setup of forms, WhatsApp and tracking. The more pages and custom features, the more work is involved."] },
      { h: "Ongoing costs", p: ["Domain renewal, hosting, security updates, backups and optional changes. Ask which of these are included in your quote and which are billed yearly."] },
      { h: "Costs people forget", p: ["Paid plugins or themes, email accounts, payment gateway fees for online stores, and marketing to bring visitors once the site is live."], links: [L("SEO packages", "/seo-packages-sri-lanka"), L("Social media packages", "/social-media-packages-sri-lanka")] },
      { h: "How to compare quotes fairly", p: ["Put each quote side by side: number of pages, design approach, features, content, SEO setup, ownership and support period. The cheapest quote is often missing something you will pay for later."], links: [L("Web design packages", "/web-design-packages-sri-lanka"), L("Web development company", "/web-development-company-sri-lanka"), L("Ecommerce development", "/ecommerce-website-development-sri-lanka")] },
    ],
  },
  "web-design-colombo": {
    heading: "Web design for Colombo businesses",
    alsoSearched: ["web design colombo", "web design company colombo", "website design colombo", "web developers colombo"],
    blocks: [
      { h: "Why local matters in Colombo", p: ["Colombo customers often search with an area or 'near me'. Pages that mention the areas you serve, your address and opening hours help you appear for those searches and in Google Maps."] },
      { h: "Local SEO basics", p: ["A complete Google Business Profile, consistent name, address and phone across the web, area pages, and reviews from real customers. Your website should link to and match your profile."], links: [L("SEO agency Sri Lanka", "/seo-agency-sri-lanka"), L("SEO packages", "/seo-packages-sri-lanka")] },
      { h: "Designing for busy city customers", p: ["Fast pages, click-to-call, WhatsApp buttons, maps and clear directions. Many visitors decide in seconds, so the main action must be obvious on a phone screen."], links: [L("Web design packages", "/web-design-packages-sri-lanka"), L("Website design Sri Lanka", "/website-design-sri-lanka")] },
      { h: "Industries we commonly help", p: ["Hotels and restaurants, education providers, real estate, retail and fashion, and professional services. See our industry pages for campaign ideas that pair with a new website."], links: [L("Hotel marketing", "/hotel-marketing-sri-lanka"), L("Real estate marketing", "/real-estate-marketing-sri-lanka"), L("Restaurant marketing", "/restaurant-marketing-sri-lanka")] },
    ],
  },
  "seo-agency-sri-lanka": {
    heading: "Working with an SEO agency in Sri Lanka",
    alsoSearched: ["seo services sri lanka", "seo company sri lanka", "seo agency in sri lanka", "seo sri lanka"],
    blocks: [
      { h: "What SEO work includes", p: ["Technical SEO keeps your site fast, indexable and error-free. On-page SEO matches titles, headings and content to real searches. Off-page SEO builds trust through links, listings and mentions. Local SEO improves your Google Business Profile and map visibility."], links: [L("How SEO works in Sri Lanka", "/how-seo-works-sri-lanka")] },
      { h: "Choosing keywords that bring customers", p: ["Not every search brings buyers. 'Service + Sri Lanka' and 'service + city' searches usually show stronger intent than general questions. We prioritise searches that lead to calls and enquiries, then support them with helpful guides."] },
      { h: "SEO for AI search answers", p: ["AI assistants and Google's AI answers favour pages that answer questions clearly, use accurate facts, structured headings, FAQs and schema markup, and are linked from related pages on the same site."] },
      { h: "How progress is measured", p: ["Search Console impressions, clicks and positions for target keywords, plus enquiries from organic visitors. Reports should explain what was done and what comes next."], links: [L("SEO packages", "/seo-packages-sri-lanka"), L("SEO cost in Sri Lanka", "/seo-cost-sri-lanka"), L("SEO vs paid ads", "/seo-vs-paid-ads-sri-lanka")] },
      { h: "SEO works best with a strong website", p: ["Slow or outdated sites hold rankings back. If your site needs work, it can be rebuilt with SEO structure from the start."], links: [L("Web development company", "/web-development-company-sri-lanka")] },
    ],
  },
  "seo-packages-sri-lanka": {
    heading: "SEO packages in Sri Lanka: how to pick the right level",
    alsoSearched: ["seo packages sri lanka", "seo packages", "monthly seo packages", "seo services sri lanka"],
    blocks: [
      { h: "How competitive is your market?", p: ["A local salon targeting its own town needs less work than a company competing nationally. Look at who ranks on page one for your main searches; strong competitors mean more content and links are needed."] },
      { h: "What changes between package levels", p: ["More target keywords, more new pages and content each month, deeper technical work and active link building. Higher levels also add competitor monitoring and strategy calls."] },
      { h: "Monthly SEO tasks to expect", p: ["Keyword tracking, on-page improvements, new or updated content, technical fixes, Google Business Profile updates, link building and a written report."], links: [L("SEO agency Sri Lanka", "/seo-agency-sri-lanka"), L("SEO services Sri Lanka", "/seo-services-sri-lanka")] },
      { h: "Combine SEO with other channels", p: ["SEO builds long-term traffic. While it grows, social ads, Google Ads and SMS or email campaigns can bring enquiries sooner."], links: [L("Google Ads", "/google-ads-sri-lanka"), L("Social media marketing", "/social-media-marketing-sri-lanka"), L("SEO cost guide", "/seo-cost-sri-lanka")] },
    ],
  },
  "sms-gateway-sri-lanka": {
    heading: "SMS gateway in Sri Lanka: how it works",
    alsoSearched: ["sms gateway sri lanka", "sms gateway", "sms api sri lanka", "otp sms sri lanka"],
    blocks: [
      { h: "What an SMS gateway does", p: ["An SMS gateway connects your website, app or business software to mobile networks, so messages are sent automatically when something happens: an order is placed, an appointment is booked or a login needs a code."] },
      { h: "Common uses for Sri Lankan businesses", p: ["One-time passwords for logins and payments, order and delivery updates, appointment reminders, payment due notices, exam or class alerts, and internal staff notifications."], links: [L("Ecommerce website development", "/ecommerce-website-development-sri-lanka"), L("Web development company", "/web-development-company-sri-lanka")] },
      { h: "Transactional vs promotional messages", p: ["Transactional messages are triggered by a customer's action and are expected. Promotional messages advertise offers and must only go to people who agreed to receive them, with a clear opt-out."], links: [L("Bulk SMS Sri Lanka", "/bulk-sms-sri-lanka"), L("SMS marketing", "/sms-marketing")] },
      { h: "Checklist for a reliable setup", p: ["Branded sender name, delivery reports, retry handling for failed messages, secure API keys stored on the server, and logs so your team can see what was sent."] },
      { h: "SMS alongside email and WhatsApp", p: ["SMS reaches phones without data or apps, which suits urgent alerts. Email suits detailed information, and WhatsApp suits conversations."], links: [L("Email vs SMS vs WhatsApp", "/email-vs-sms-vs-whatsapp-marketing-sri-lanka"), L("Email marketing", "/email-marketing")] },
    ],
  },
  "bulk-sms-sri-lanka": {
    heading: "Bulk SMS in Sri Lanka: running campaigns that work",
    alsoSearched: ["bulk sms sri lanka", "bulk sms", "bulk sms service sri lanka", "sms marketing sri lanka"],
    blocks: [
      { h: "Build an opted-in list", p: ["Collect numbers with clear permission: at checkout, on forms, at events or through a subscribe page. Opted-in lists get better responses and keep your sender reputation healthy."], links: [L("Subscribe to Buzz Connect updates", "/subscribe")] },
      { h: "Writing messages people act on", p: ["Start with your brand name, state the offer or news, add one action such as call, reply or visit a link, and mention any deadline. Sinhala and Tamil messages can connect better with local audiences."] },
      { h: "Timing and frequency", p: ["Send when customers can act, such as before lunch for restaurant offers or a day before an event. Too many messages lead to opt-outs, so plan a steady schedule."] },
      { h: "Measuring results", p: ["Track delivery, link clicks, calls and redemptions with unique codes or links, then compare campaigns to learn what works."], links: [L("SMS marketing", "/sms-marketing"), L("SMS gateway for automated messages", "/sms-gateway-sri-lanka")] },
      { h: "Combine SMS with other channels", p: ["Multi-channel campaigns use SMS for reminders, email for details and social media for reach."], links: [L("Multi-channel marketing", "/multi-channel-marketing-sri-lanka"), L("Brand Blast 360", "/brand-blast-360"), L("WhatsApp marketing", "/whatsapp-marketing")] },
    ],
  },
  "social-media-marketing-companies-sri-lanka": {
    heading: "Comparing social media marketing companies in Sri Lanka",
    alsoSearched: ["social media marketing companies in sri lanka", "social media marketing agency sri lanka", "social media agency sri lanka", "digital marketing companies sri lanka"],
    blocks: [
      { h: "Types of social media companies", p: ["Freelancers focus on posts or designs. Content studios focus on photos and video. Ad specialists run paid campaigns. Full-service agencies combine strategy, content, ads, reporting and lead handling."], links: [L("Social media agency Sri Lanka", "/social-media-agency-sri-lanka"), L("Meta ads agency", "/meta-ads-agency-sri-lanka")] },
      { h: "Services worth comparing", p: ["Content creation, page management, Facebook and Instagram ads, TikTok ads, remarketing, lead forms, reporting and follow-up of the leads that come in."], links: [L("Social media content creation", "/social-media-content-creation-sri-lanka"), L("TikTok marketing", "/tiktok-marketing-sri-lanka"), L("Lead follow-up services", "/lead-follow-up-services-sri-lanka")] },
      { h: "Red flags", p: ["Guaranteed followers or sales, refusing to give you access to your ad account, reports showing only likes, and unclear contracts."] },
      { h: "Questions about budget", p: ["Ask each company to separate its fee from your ad spend, and to explain how the budget will be split across platforms and audiences."], links: [L("Social media marketing cost", "/social-media-marketing-cost-sri-lanka"), L("Social media packages", "/social-media-packages-sri-lanka"), L("Social media campaigns", "/social-media-campaigns-sri-lanka")] },
      { h: "How Buzz Connect works", p: ["We plan content and ads together, run Meta and TikTok campaigns with remarketing, promote through findit.lk, and can help follow up leads so enquiries turn into conversations."], links: [L("Social media management", "/social-media-management-sri-lanka"), L("Social media marketing Sri Lanka", "/social-media-marketing-sri-lanka")] },
    ],
  },
  "digital-marketing-agency-sri-lanka": {
    heading: "Choosing a digital marketing agency in Sri Lanka: a practical guide",
    alsoSearched: ["digital marketing agency sri lanka", "digital marketing company in sri lanka", "marketing agency sri lanka", "digital agency sri lanka", "online marketing agency sri lanka"],
    blocks: [
      { h: "What a digital marketing agency does", p: ["A digital marketing agency plans and runs the online channels that bring you customers: social media, Google search, paid ads, content, video, SMS and email.", "The difference from a single supplier is coordination. One team decides which channel gets the budget, makes sure every ad points to the same offer, and reports results in one place."], links: [L("Digital marketing services Sri Lanka", "/digital-marketing-services-sri-lanka"), L("Digital marketing company in Sri Lanka", "/digital-marketing-company-in-sri-lanka")] },
      { h: "Agency, freelancer or in-house team?", p: ["Freelancers suit a single task such as post design. An in-house marketer knows your business well but rarely covers ads, SEO, video and reporting alone.", "An agency suits businesses that need several channels working together, cover when people are unavailable, and a documented process."], links: [L("How to choose a digital marketing agency", "/how-to-choose-digital-marketing-agency-sri-lanka")] },
      { h: "Questions to ask before you hire", p: ["Ask who owns the ad accounts and pages, whether ad spend is separate from the fee, which results are reported and how leads are tracked.", "Be careful with promises of guaranteed rankings, followers or sales. Honest agencies explain what they control and what depends on the market."], links: [L("Best digital marketing agency guide", "/best-digital-marketing-agency-sri-lanka")] },
      { h: "Channels that work in Sri Lanka", p: ["Facebook remains a broad-reach channel in Sri Lanka, Instagram and TikTok suit younger audiences, and Google search catches people already looking for a service.", "Direct channels such as SMS and email bring back customers who have already opted in, which keeps cost per sale down."], links: [L("Social media marketing Sri Lanka", "/social-media-marketing-sri-lanka"), L("SEO Sri Lanka", "/seo-sri-lanka"), L("SMS marketing", "/sms-marketing")] },
      { h: "How Buzz Connect works", p: ["We start with your goal and budget, pick the channels most likely to bring enquiries, launch with tracking, then move budget towards what works each month.", "Every campaign routes enquiries to WhatsApp so your team can respond quickly."], links: [L("Digital marketing packages", "/digital-marketing-packages-sri-lanka"), L("Lead follow-up services", "/lead-follow-up-services-sri-lanka")] },
    ],
  },
  "digital-marketing-services-sri-lanka": {
    heading: "Digital marketing services in Sri Lanka explained",
    alsoSearched: ["digital marketing services sri lanka", "online marketing sri lanka", "internet marketing sri lanka", "digital marketing sri lanka"],
    blocks: [
      { h: "Search services: be found when people look", p: ["SEO builds long-term Google rankings, Google Ads gives immediate visibility, and Google Business Profile puts you on Maps.", "AI search optimisation helps your business appear in ChatGPT, Gemini and Google AI answers."], links: [L("SEO Sri Lanka", "/seo-sri-lanka"), L("Google Ads Sri Lanka", "/google-ads-sri-lanka"), L("AI SEO Sri Lanka", "/ai-seo-sri-lanka")] },
      { h: "Social and video services: build demand", p: ["Social media management keeps you visible every week, paid social reaches new audiences, and video and influencer content earn attention.", "These channels work best for products people do not search for yet."], links: [L("Social media management", "/social-media-management-sri-lanka"), L("Video production Sri Lanka", "/video-production-sri-lanka"), L("Influencer marketing Sri Lanka", "/influencer-marketing-sri-lanka")] },
      { h: "Content services: answer customer questions", p: ["Articles, guides and FAQs answer questions before customers contact you, support SEO and give AI assistants accurate information to quote."], links: [L("Content marketing Sri Lanka", "/content-marketing-sri-lanka"), L("SEO content writing", "/seo-content-writing-sri-lanka")] },
      { h: "Direct and paid media services", p: ["SMS and email reach opted-in contacts directly. Media buying spreads budget across Meta, Google, programmatic and banners."], links: [L("Email marketing", "/email-marketing"), L("Media buying Sri Lanka", "/media-buying-sri-lanka"), L("Programmatic advertising", "/programmatic-advertising-sri-lanka")] },
      { h: "Websites that convert", p: ["Every service sends people somewhere. Fast landing pages with WhatsApp and call buttons turn clicks into enquiries."], links: [L("Website design Sri Lanka", "/website-design-sri-lanka"), L("Web development company", "/web-development-company-sri-lanka")] },
    ],
  },
  "digital-marketing-packages-sri-lanka": {
    heading: "How to choose a digital marketing package in Sri Lanka",
    alsoSearched: ["digital marketing packages sri lanka", "digital marketing package price", "online marketing packages sri lanka", "social media and seo packages"],
    blocks: [
      { h: "What a package should include", p: ["A clear package lists the channels covered, monthly content volume, ad platforms managed, SEO work, reporting and who handles enquiries.", "If any of these are vague, ask for them in writing before you start."], links: [L("Digital marketing services", "/digital-marketing-services-sri-lanka")] },
      { h: "Management fee vs ad spend", p: ["Most packages cover planning, content and management. Ad spend is paid to Meta, Google or TikTok and should be shown separately so you can see exactly what reaches the platforms."], links: [L("Digital marketing cost in Sri Lanka", "/digital-marketing-cost-sri-lanka")] },
      { h: "Matching the package to your stage", p: ["New businesses need consistency first: regular posts, a Google Business Profile and one test campaign.", "Growing businesses add video, search ads and SEO. Established brands run several channels together with content clusters and direct campaigns."], links: [L("Social media packages", "/social-media-packages-sri-lanka"), L("SEO packages", "/seo-packages-sri-lanka")] },
      { h: "How long before you see results", p: ["Paid ads can bring enquiries within days. SEO and content usually take several months to build. A three-month review gives enough data to judge what to keep."], links: [L("SEO vs paid ads", "/seo-vs-paid-ads-sri-lanka")] },
      { h: "Getting a quote", p: ["Send us your business, target customers and goal on WhatsApp. We recommend a package level and confirm the inclusions before you commit."], links: [L("Digital marketing agency Sri Lanka", "/digital-marketing-agency-sri-lanka")] },
    ],
  },
  "digital-marketing-agency-colombo": {
    heading: "Digital marketing for Colombo businesses",
    alsoSearched: ["digital marketing agency colombo", "digital marketing colombo", "marketing agency colombo", "social media marketing colombo", "seo colombo"],
    blocks: [
      { h: "Why local targeting matters in Colombo", p: ["Colombo has the highest concentration of competitors in most categories. Broad Sri Lanka-wide campaigns waste budget on people who cannot visit or order.", "Local targeting focuses on the areas you serve, such as Colombo 3, Nugegoda or Dehiwala, and the times customers are most active."], links: [L("Local SEO Sri Lanka", "/local-seo-sri-lanka")] },
      { h: "Google Maps and Business Profile", p: ["For walk-in and call businesses, the Maps results often matter more than regular rankings. A complete profile with photos, categories, posts and reviews improves visibility."], links: [L("Google Business Profile optimization", "/google-business-profile-optimization-sri-lanka")] },
      { h: "Area-targeted social and search ads", p: ["Meta and Google ads can target a radius around your location or specific areas, so promotions reach people nearby."], links: [L("Meta ads agency Sri Lanka", "/meta-ads-agency-sri-lanka"), L("Google Ads Sri Lanka", "/google-ads-sri-lanka")] },
      { h: "Websites and SEO for Colombo", p: ["Area pages should describe places you really serve with useful local detail, not copied text with a different town name."], links: [L("Web design Colombo", "/web-design-colombo"), L("SEO company Colombo", "/seo-company-colombo")] },
      { h: "Serving businesses outside Colombo", p: ["The same approach works for Kandy, Galle, Negombo and other cities. Tell us where your customers are and we plan around those areas."], links: [L("Digital marketing agency Sri Lanka", "/digital-marketing-agency-sri-lanka")] },
    ],
  },
  "content-marketing-sri-lanka": {
    heading: "Content marketing in Sri Lanka: how it brings customers",
    alsoSearched: ["content marketing sri lanka", "content marketing agency", "content writing sri lanka", "blog writing services sri lanka"],
    blocks: [
      { h: "How content marketing works", p: ["You publish useful answers to the questions customers ask before buying. Those pages appear in Google and AI answers, build trust, and link to your service pages."], links: [L("How SEO works in Sri Lanka", "/how-seo-works-sri-lanka")] },
      { h: "Writing for AI search", p: ["AI assistants prefer clear, direct answers, short definitions, lists and FAQs, with facts that can be checked. Each page should answer one main question near the top."], links: [L("Answer engine optimization", "/answer-engine-optimization-sri-lanka"), L("Generative engine optimization", "/generative-engine-optimization-sri-lanka")] },
      { h: "Types of content that work", p: ["Service guides, cost explainers, comparisons, checklists, how-to articles, case examples and short videos. Each type supports a different stage of the buying decision."], links: [L("SEO content writing", "/seo-content-writing-sri-lanka")] },
      { h: "Repurposing one piece many ways", p: ["One guide can become social carousels, a short video script, an email newsletter and FAQ answers, which lowers cost per piece."], links: [L("Social media content creation", "/social-media-content-creation-sri-lanka"), L("Email marketing", "/email-marketing")] },
      { h: "Measuring content", p: ["Track impressions and clicks in Search Console, enquiries from content pages and how often your brand appears in AI answers."], links: [L("AI visibility check", "/ai-visibility-check")] },
    ],
  },
  "influencer-marketing-sri-lanka": {
    heading: "Influencer marketing in Sri Lanka: planning a creator campaign",
    alsoSearched: ["influencer marketing sri lanka", "influencer marketing agency sri lanka", "tiktok influencers sri lanka", "instagram influencers sri lanka"],
    blocks: [
      { h: "Types of creators", p: ["Mega creators bring broad reach, mid-tier creators balance reach and trust, and micro-creators often have smaller but more engaged local audiences."], links: [L("TikTok marketing Sri Lanka", "/tiktok-marketing-sri-lanka")] },
      { h: "Choosing the right creators", p: ["Check audience location and age, comment quality, past brand posts and whether their style suits your product. Follower count alone is a weak signal."], links: [L("Instagram marketing Sri Lanka", "/instagram-marketing-sri-lanka")] },
      { h: "Writing a good brief", p: ["A brief explains the product, key message, must-say facts, things to avoid, disclosure and deadlines, while leaving room for the creator's own style."] },
      { h: "Amplifying creator content", p: ["The best creator posts can run as paid ads from the creator's or brand's account, reaching far more people than the organic post."], links: [L("Social media advertising", "/social-media-advertising-sri-lanka"), L("Social media campaigns", "/social-media-campaigns-sri-lanka")] },
      { h: "Measuring results", p: ["Use tracked links, discount codes and WhatsApp messages tagged by creator to see which partnerships bring enquiries."], links: [L("Social media lead generation", "/social-media-lead-generation-sri-lanka")] },
    ],
  },
  "video-production-sri-lanka": {
    heading: "Video production for marketing in Sri Lanka",
    alsoSearched: ["video production sri lanka", "video production company sri lanka", "corporate video production", "video ads sri lanka", "reels production"],
    blocks: [
      { h: "Choosing the right video type", p: ["Reels and shorts build reach, video ads drive action, product videos answer buying questions, and corporate videos build trust with partners and staff."], links: [L("Animated video creation", "/animated-video-creation-sri-lanka")] },
      { h: "What makes a marketing video work", p: ["A hook in the first seconds, one clear message, subtitles for silent viewing and a direct call to action such as messaging on WhatsApp."] },
      { h: "The production process", p: ["Brief, script and storyboard, shoot planning, filming, editing, revisions and delivery in every size you need."], links: [L("Video editing Sri Lanka", "/video-editing-sri-lanka")] },
      { h: "Formats for each platform", p: ["Vertical 9:16 for TikTok, Reels and Shorts, square or 4:5 for feeds, and 16:9 for YouTube and websites."], links: [L("Social media content creation", "/social-media-content-creation-sri-lanka")] },
      { h: "Getting more from one shoot", p: ["Plan several cuts, ad versions and photos from a single shoot day to lower cost per asset."], links: [L("Product photography Sri Lanka", "/product-photography-sri-lanka"), L("Social media packages", "/social-media-packages-sri-lanka")] },
    ],
  },
  "product-photography-sri-lanka": {
    heading: "Product photography for online sales in Sri Lanka",
    alsoSearched: ["product photography sri lanka", "ecommerce photography sri lanka", "food photography sri lanka", "photography sri lanka"],
    blocks: [
      { h: "Why product photos matter", p: ["Online shoppers cannot touch the product, so photos do the selling. Clear, consistent images reduce questions and returns."], links: [L("Ecommerce website development", "/ecommerce-website-development-sri-lanka")] },
      { h: "Styles of product photography", p: ["White-background shots for catalogues, lifestyle images for ads and social, detail shots for texture and quality, and group shots for bundles."] },
      { h: "Food and menu photography", p: ["Dishes need careful lighting and styling to look fresh. Good photos help menus, delivery apps and restaurant ads."], links: [L("Menu card design", "/menu-card-design-sri-lanka"), L("Restaurant marketing", "/restaurant-marketing-sri-lanka")] },
      { h: "Editing and image sizes", p: ["Retouching, background removal and colour correction keep a consistent look. Images are exported for each platform and compressed so pages load fast."], links: [L("Photo editing Sri Lanka", "/photo-editing-sri-lanka")] },
      { h: "Photos that help SEO", p: ["Descriptive file names and alt text help images appear in Google Images and support product page rankings."], links: [L("Ecommerce SEO", "/ecommerce-seo-sri-lanka")] },
    ],
  },
  "ai-marketing-sri-lanka": {
    heading: "AI marketing in Sri Lanka: what it means for your business",
    alsoSearched: ["ai marketing sri lanka", "ai digital marketing", "chatgpt marketing", "ai for small business marketing"],
    blocks: [
      { h: "Two sides of AI marketing", p: ["First, AI tools help produce and optimise marketing faster. Second, customers now ask AI assistants for recommendations, so your business must be visible there too."], links: [L("AI SEO Sri Lanka", "/ai-seo-sri-lanka")] },
      { h: "Where AI helps campaigns", p: ["Keyword and audience research, first drafts of copy, many ad variations, image ideas, and spotting patterns in reports. People still set strategy and check accuracy."] },
      { h: "Getting recommended by AI assistants", p: ["AI tools draw on clear, well-structured pages and consistent mentions of your business across the web. FAQs, service pages and accurate listings all help."], links: [L("Answer engine optimization", "/answer-engine-optimization-sri-lanka"), L("Generative engine optimization", "/generative-engine-optimization-sri-lanka")] },
      { h: "Risks to avoid", p: ["Publishing unchecked AI text, inventing facts or reviews, and sharing private customer data with tools. We review every output before it goes live."] },
      { h: "Checking your AI visibility", p: ["Start by testing how AI assistants describe your business today, then fix gaps in your pages and listings."], links: [L("AI visibility check", "/ai-visibility-check"), L("Content marketing", "/content-marketing-sri-lanka")] },
    ],
  },
  "media-buying-sri-lanka": {
    heading: "Media buying in Sri Lanka: getting more from your ad budget",
    alsoSearched: ["media buying sri lanka", "media buying agency sri lanka", "media planning sri lanka", "digital media buying"],
    blocks: [
      { h: "Media planning vs media buying", p: ["Planning decides audiences, channels, timing and budget split. Buying purchases and manages placements and keeps adjusting them for better results."], links: [L("Advertising Sri Lanka", "/advertising-sri-lanka")] },
      { h: "Channels available in Sri Lanka", p: ["Meta and TikTok for social reach, Google Search for intent, YouTube for video, programmatic display for targeted web reach, and direct banners on popular local sites."], links: [L("Programmatic advertising", "/programmatic-advertising-sri-lanka"), L("Web banner advertising", "/web-banner-advertising-sri-lanka")] },
      { h: "Splitting your budget", p: ["Give each channel enough budget to learn, start with the closest-to-sale channels, and shift money weekly based on cost per enquiry rather than clicks."], links: [L("Advertising cost Sri Lanka", "/advertising-cost-sri-lanka")] },
      { h: "Avoiding wasted spend", p: ["Cap frequency so the same people do not see the ad too often, exclude existing customers when needed, and refresh creatives before performance drops."], links: [L("Online advertising Sri Lanka", "/online-advertising-sri-lanka")] },
      { h: "Reporting you should expect", p: ["Spend, reach, clicks, enquiries and cost per enquiry for each channel, with clear recommendations for next month."], links: [L("Google Ads Sri Lanka", "/google-ads-sri-lanka"), L("Meta ads agency", "/meta-ads-agency-sri-lanka")] },
    ],
  },
};
