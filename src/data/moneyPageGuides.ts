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
};
