import { Link } from "react-router-dom";
import { bb360Packages } from "@/data/bb360ServicePages";
import { socialCampaignPackages } from "@/data/socialPackages";
import { industryRouteById } from "@/data/bb360IndustryRegistry";
import { Mail, MessageSquare, Smartphone, Globe, Search, PenTool, Monitor, Package, ArrowRight, Target, Share2, Zap, Radar, Linkedin, MousePointer2, UserRound, Check, Image } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Brand Blast 360",
    bullets: ["750,000 email subscribers", "Facebook + LinkedIn exposure", "Findit.lk featured ads", "Remarketing 100K reach", "988,000+ total verified reach"],
    description: "One campaign. Five channels. Maximum reach. Starting LKR 15,000.",
    path: "/brand-blast-360",
    highlight: true,
  },
  {
    icon: Mail,
    title: "Email Marketing",
    bullets: ["350,000+ active email database", "50,000+ VIP audience reach", "10,000+ highly targeted databases", "Bulk email campaigns"],
    description: "Ideal for promotions, education intakes, product launches, and brand awareness.",
    path: "/email-marketing",
    highlight: true,
  },
  {
    icon: Smartphone,
    title: "SMS Marketing",
    bullets: ["Corporate database – 300,000", "Top marketers – 200,000", "All Island reach – 600,000", "Promotional & transactional SMS"],
    description: "Best for urgent promotions, alerts, and time-sensitive campaigns.",
    path: "/sms-marketing",
    highlight: true,
  },
  {
    icon: MessageSquare,
    title: "WhatsApp Marketing",
    bullets: ["Bulk WhatsApp campaigns", "Targeted audience segmentation", "Rich media (images, videos, flyers)", "High conversion rates"],
    description: "Perfect for personalized communication and lead generation.",
    path: "/whatsapp-marketing",
    highlight: true,
  },
  {
    icon: Package,
    title: "Multi Channel Marketing",
    bullets: ["Reach 450,000 audience", "Reach 550,000 audience", "Reach 575,000 audience", "Reach 625,000 audience"],
    description: "Ideal for both SMEs and large-scale businesses.",
    path: "/multi-channel-marketing-sri-lanka",
    highlight: true,
  },
  {
    icon: Target,
    title: "Lead Generation",
    bullets: ["Multi-channel lead campaigns", "Database targeting & segmentation", "Landing page creation", "High-quality business leads"],
    description: "Generate high-quality leads and grow your customer base.",
    path: "/lead-generation-sri-lanka",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    bullets: ["Facebook & Instagram advertising", "Content creation & post design", "TikTok & LinkedIn campaigns", "Campaign management & reporting"],
    description: "Grow your brand with targeted social media campaigns.",
    path: "/social-media-marketing-sri-lanka",
  },
  {
    icon: Globe,
    title: "Web Advertising & Banners",
    bullets: ["Banner placements", "Discount coupons", "Web advertising placements"],
    description: "Promote your brand through banners, coupons, and web ads.",
    path: "/online-advertising-sri-lanka",
  },
  {
    icon: Radar,
    title: "Programmatic Advertising",
    bullets: ["Sri Lanka's only Premium PMP", "FindIt.lk + Studyway.lk + YouJobs.lk", "Zero ad fraud · 100% verified LK", "From Rs. 25,000 · Live in 24h"],
    description: "The premium tier of programmatic — brand-safe, guaranteed placements.",
    path: "/programmatic-advertising-sri-lanka",
  },
  {
    icon: PenTool,
    title: "Graphic Designing",
    bullets: ["E-flyers & artwork", "Social media creatives", "Animated videos"],
    description: "Professional design including e-flyers, creatives, and videos.",
    path: "/graphic-designing-in-sri-lanka",
  },
  {
    icon: Search,
    title: "SEO Services",
    bullets: ["Improve Google rankings", "Increase website traffic", "Generate more leads"],
    description: "Improve rankings, increase traffic, and generate leads.",
    path: "/seo-sri-lanka",
  },
  {
    icon: Monitor,
    title: "Website Designing",
    bullets: ["Professional websites", "Enhanced online presence", "Increased credibility"],
    description: "Build professional websites that enhance your credibility.",
    path: "/website-design-sri-lanka",
  },
  {
    icon: Search,
    title: "Google Ads",
    bullets: ["Search, Display & YouTube campaigns", "Keyword & location targeting", "Budget management", "Conversion tracking & reporting"],
    description: "Reach people searching for your products or services with targeted paid campaigns.",
    path: "/google-ads-sri-lanka",
  },
  {
    icon: MessageSquare,
    title: "Answer Engine Optimization (AEO)",
    bullets: ["Customer-question research", "Answer-focused content", "Business-information consistency", "AI visibility checks"],
    description: "Improve your service pages with clear answers and accurate business information for search engines and AI assistants.",
    path: "/answer-engine-optimization-sri-lanka",
  },
];

const visualKinds: Record<string, string> = {
  "Email Marketing": "email", "SMS Marketing": "sms", "WhatsApp Marketing": "whatsapp",
  "Brand Blast 360": "blast", "Multi Channel Marketing": "multi", "Social Media Marketing": "social",
  "SEO Services": "seo", "Website Designing": "web", "Graphic Designing": "design",
  "Lead Generation": "lead", "Web Advertising & Banners": "banner", "Programmatic Advertising": "programmatic",
  "Google Ads": "googleads",
  "Answer Engine Optimization (AEO)": "aeo",
};

const serviceUses: Record<string, string> = {
  blast: "Launch your brand across five channels",
  email: "Send offers directly to email inboxes",
  sms: "Share time-sensitive offers by text",
  whatsapp: "Send visual offers on WhatsApp",
  multi: "Promote one offer across multiple channels",
  social: "Put your brand in social feeds",
  seo: "Help customers find you on Google",
  aeo: "Make your business information clearer for AI search.",
  googleads: "Turn relevant searches into customer enquiries",
  web: "Give your business an online home",
  design: "Turn your offer into eye-catching artwork",
  lead: "Collect enquiries from interested customers",
  banner: "Display your offer on websites",
  programmatic: "Place digital ads across publisher sites",
};

const ServiceIllustration = ({ kind }: { kind: string }) => (
  <div className={`home-service-art home-art-${kind}`} aria-hidden="true">
    {kind === "email" ? <><div className="home-inbox"><Mail /><div><b>Inbox · Your business</b><span>Subject: Discover our latest offer</span></div><span className="home-unread" /></div><div className="home-email-preview"><span>EMAIL CAMPAIGN</span><b>A new offer. Just for you.</b><small>Explore the offer <ArrowRight size={12} /></small></div></>
    : kind === "sms" ? <><div className="home-preview-heading"><Smartphone size={14} /> SMS · Your business</div><div className="home-chat"><span>Our latest offer is here. View details at your-business.lk</span></div><div className="home-message-note"><Check size={13} /> A short text. A clear next step.</div></>
    : kind === "whatsapp" ? <><div className="home-preview-heading"><MessageSquare size={14} /> WhatsApp · Your business</div><div className="home-whatsapp-preview"><div><Image size={22} /><b>Your latest offer</b></div><span>See our new collection. Message us for details.</span><small>View offer <ArrowRight size={12} /></small></div></>
    : kind === "social" ? <div className="home-social-preview"><div className="home-social-post"><div><span><UserRound size={15} /></span><b>Your business<small>Sponsored post · Example</small></b></div><div className="home-post-art"><Share2 /><b>Stop the scroll.<br />Show your brand.</b><span>Discover more <ArrowRight size={13} /></span></div><small>Content + advertising + reporting</small></div><div className="home-social-networks">{[{name: "Facebook", symbol: "f"}, {name: "Instagram", symbol: "◎"}, {name: "TikTok", symbol: "♪"}, {name: "LinkedIn", symbol: "in"}].map(({name, symbol}) => <span key={name}><b>{symbol}</b>{name}</span>)}</div></div>
    : kind === "web" ? <div className="home-browser"><div className="home-browser-bar"><i /><i /><i /></div><div className="home-browser-layout"><div><b>Your business,<br />beautifully online.</b><i /></div><span /><span /></div></div>
    : kind === "seo" ? <div className="home-search-visual"><div><Search />Your service in Sri Lanka</div><div className="home-search-result"><small>your-business.lk</small><b>Your business · Your services</b><p>Help customers discover what you offer.</p></div><span>Search result example · Not a ranking promise</span></div>
    : kind === "googleads" ? <div className="home-search-visual"><div><Search />Find your next customer</div><div className="home-search-result"><small>Sponsored · your-business.lk</small><b>Your service. When they need it.</b><p>Explore your offer and enquire today.</p></div><span>Paid search ad example · Results vary</span></div>
    : kind === "aeo" ? <div className="home-aeo-preview"><div className="home-aeo-question"><MessageSquare size={16} /><span>What does your business offer?</span></div><div className="home-aeo-answer"><span>ANSWER-FOCUSED CONTENT</span><b>Your services. Clearly explained.</b><p>What you do, who you help and how customers can contact you.</p><small><Check size={13} /> Clear answers · Accurate facts</small></div><span className="home-aeo-example">Illustrative example—not a live AI result</span></div>
    : kind === "design" ? <div className="home-design-preview"><div className="home-design-toolbar"><PenTool size={14} /><span>Campaign artwork</span></div><div className="home-design-poster"><span>YOUR BRAND</span><b>Make your<br />offer stand out.</b><span className="home-poster-button">Discover more <ArrowRight size={12} /></span><div className="home-poster-shape" /></div><small>Flyers · Social creatives · Motion</small></div>
    : kind === "blast" ? <div className="home-blast-network"><div className="home-blast-center"><Zap /><b>Brand Blast <strong>360</strong></b><span>One campaign. Five channels.</span></div><div className="home-blast-channels">{[{ Icon: Mail, label: "Email" }, { Icon: Share2, label: "Facebook" }, { Icon: Linkedin, label: "LinkedIn" }, { Icon: Globe, label: "Findit.lk" }, { Icon: Radar, label: "Remarketing" }].map(({ Icon, label }) => <div key={label}><Icon /><span>{label}</span></div>)}</div></div>
    : kind === "multi" ? <div className="home-channel-flow"><span>One offer. Multiple touchpoints.</span><div>{[{ Icon: Mail, label: "Email" }, { Icon: Smartphone, label: "SMS" }, { Icon: MessageSquare, label: "WhatsApp" }, { Icon: Globe, label: "Web" }, { Icon: Share2, label: "Social" }].map(({ Icon, label }) => <span key={label}><Icon /><small>{label}</small></span>)}</div></div>
    : kind === "lead" ? <div className="home-lead-preview"><div><Target size={18} /><b>Customer enquiry</b><span>Example</span></div><span><UserRound size={14} /> Name & contact details</span><span><MessageSquare size={14} /> Interested in your service</span><small>Campaign → Enquiry → Follow-up</small></div>
    : kind === "banner" ? <div className="home-banner-preview"><div className="home-preview-heading"><Globe size={14} /> Publisher website · Example</div><div className="home-display-ad"><span>ADVERTISEMENT</span><b>Your brand.<br />Your latest offer.</b><small>Learn more <MousePointer2 size={14} /></small></div><div className="home-page-lines"><i /><i /></div></div>
    : <div className="home-programmatic-preview"><div><Radar size={19} /><b>Your digital ad</b></div><ArrowRight size={18} /><div className="home-publisher-art"><span>Findit.lk</span><span>Studyway.lk</span><span>YouJobs.lk</span></div><small>One campaign → Publisher placements</small></div>}
  </div>
);

const ServicesSection = () => {
  const order = ["Social Media Marketing", "Email Marketing", "SMS Marketing", "WhatsApp Marketing", "Google Ads", "SEO Services", "Answer Engine Optimization (AEO)", "Website Designing", "Graphic Designing", "Multi Channel Marketing", "Lead Generation", "Web Advertising & Banners", "Programmatic Advertising"];
  return (
    <section id="services" className="home-services">
      <div className="container mx-auto px-4">
        <div className="home-section-heading">
          <span className="home-eyebrow">Our Services</span>
          <h2>Complete Digital Marketing Solutions</h2>
          <p>From social media and email marketing Sri Lanka to SMS, WhatsApp, Google Ads and SEO — find the right service for your business.</p>
        </div>
        <nav className="home-service-nav" aria-label="Explore homepage services"><a href="#home-service-social"><Package size={16} />Browse all services</a><a href="#home-brand-blast"><Zap size={16} />Brand Blast 360</a><a href="#home-social-campaign"><Share2 size={16} />Social Campaigns</a></nav>
        <div className="home-service-grid">
          <article id="home-brand-blast" className="home-blast-product" aria-labelledby="home-blast-title">
            <div className="home-blast-product-copy">
              <span className="home-blast-product-label"><Zap size={15} /> The short-term brand awareness boost</span>
              <h3 id="home-blast-title"><Link to="/brand-blast-360">Brand Blast <strong>360</strong></Link></h3>
              <p className="home-blast-product-promise">One campaign.<br /><strong>Five ways to get noticed.</strong></p>
              <p className="home-blast-product-intro">A quick brand-awareness boost for your business. Promote a launch, seasonal offer or event across five coordinated channels—not just one social post.</p>
              <ul className="home-blast-preview-list"><li><Check size={16} /> See how the five channels work together</li><li><Check size={16} /> Compare packages and what’s included</li><li><Check size={16} /> Find a campaign for your industry</li></ul>
              <div className="home-blast-product-actions"><Link to="/brand-blast-360" className="home-blast-product-cta">See what’s inside Brand Blast 360 <ArrowRight size={19} /></Link><span>Starting from <b>LKR 15,000</b></span></div>
              <small className="home-blast-product-note">Launch follows approved artwork and payment. Results vary by offer and audience.</small>
            </div>
            <div className="home-blast-product-visual">
              <Link to="/brand-blast-360" className="home-blast-campaign-preview" aria-label="Preview the Brand Blast 360 campaign">
                <div className="home-blast-preview-top"><span><Zap size={14} /> CAMPAIGN SNAPSHOT</span><span>01 offer / 05 channels</span></div>
                <div className="home-blast-spotlight"><span>YOUR BRAND. YOUR NEXT BIG OFFER.</span><div><b>360<span>BRAND AWARENESS BOOST</span></b><Zap /></div><p>A launch. A seasonal offer. An event.</p></div>
                <div className="home-blast-product-channels">{[{ Icon: Mail, label: "Email", detail: "Into inboxes" }, { Icon: Share2, label: "Facebook", detail: "Into social feeds" }, { Icon: Linkedin, label: "LinkedIn", detail: "In front of professionals" }, { Icon: Globe, label: "Findit.lk", detail: "Across discovery pages" }, { Icon: Radar, label: "Remarketing", detail: "Reconnect with interest" }].map(({ Icon, label, detail }, index) => <span key={label}><i>0{index + 1}</i><Icon size={19} /><b>{label}<small>{detail}</small></b></span>)}</div>
                <div className="home-blast-preview-footer"><span>Open the full campaign breakdown</span><ArrowRight size={20} /></div>
              </Link>
            </div>
            <div className="home-blast-packages"><h4>Pick your package. Every campaign uses all five channels.</h4><div>{bb360Packages.map((pack, index) => <Link key={pack.name} to="/brand-blast-360" className={index === 2 ? "home-package-featured" : ""}><span className="home-package-label">{index === 2 ? "Most popular" : index === 3 ? "Best value" : "Campaign bundle"}</span><b>{pack.name}</b><span>{pack.campaigns}</span><strong>{pack.price}</strong><small>{pack.perCampaign}</small><em>{pack.highlight}</em><span className="home-package-explore">Explore package <ArrowRight size={15} /></span></Link>)}</div></div>
            <div className="home-blast-industry-row"><div><b>Find the campaign for your industry</b><span>One product. An offer tailored to your business.</span></div><div>{[{ id: "hotel", label: "Hotels" }, { id: "retail", label: "Retail" }, { id: "real", label: "Real estate" }, { id: "edu", label: "Education" }, { id: "food", label: "Restaurants" }, { id: "biz", label: "B2B services" }].map(({ id, label }) => <Link key={id} to={industryRouteById[id]}>{label}<ArrowRight size={12} /></Link>)}<Link to="/brand-blast-360">All industries <ArrowRight size={12} /></Link></div></div>
          </article>
          {order.map((title) => {
            const s = services.find((item) => item.title === title)!;
            const kind = visualKinds[title];
            return <article id={`home-service-${kind}`} key={s.title} className={`home-service-card home-service-${kind}${["lead", "banner", "programmatic", "multi"].includes(kind) ? " home-service-compact" : ""}`}>
              {s.highlight && <span className="home-popular">{kind === "blast" ? "Featured campaign" : "Popular"}</span>}
              <header className="home-service-title"><span className="home-service-title-icon"><s.icon size={21} /></span><h3><Link to={s.path}>{s.title}</Link></h3></header>
              <ServiceIllustration kind={kind} />
              <div className="home-service-copy">
                <div className="home-service-purpose"><s.icon size={16} /><span>{serviceUses[kind]}</span></div>
                <p>{s.description}</p>
                <ul>{s.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                <Link to={s.path} className="home-service-link">Explore {kind === "aeo" ? "Answer Engine Optimization" : s.title} <ArrowRight size={18} /></Link>
              </div>
            </article>;
          })}
        </div>
        <div className="home-service-help"><div><strong>Not sure where to start?</strong><p>Browse individual services or explore a coordinated campaign for your next offer.</p></div><Link to="/brand-blast-360">Explore Brand Blast 360 <ArrowRight size={16} /></Link><Link to="/contact-us">Free Consultation <ArrowRight size={16} /></Link></div>
      </div>
    </section>
  );
};

export const SocialCampaignSection = () => (
  <section className="home-social-feature" aria-label="Social Media Marketing Campaigns"><div className="container mx-auto px-4">
    <article id="home-social-campaign" className="home-social-campaign" aria-labelledby="home-social-campaign-title">
            <div className="home-social-campaign-copy">
              <span className="home-social-campaign-label"><Share2 size={15} /> Social-first. Supported across channels.</span>
              <h2 id="home-social-campaign-title"><Link to="/social-media-campaigns-sri-lanka">Social Media Marketing Campaigns</Link></h2>
              <p className="home-social-campaign-promise">One offer.<br /><strong>More ways to get noticed.</strong></p>
              <p>Start with a boosted social campaign, add Findit.lk visibility, and reinforce the same offer through email, SMS and WhatsApp to opted-in contacts with selected packages.</p>
              <ul><li><Check size={15} /> Creative and targeting built around your offer</li><li><Check size={15} /> Social boosting plus Findit.lk promotion</li><li><Check size={15} /> Direct outreach and remarketing in selected plans</li></ul>
              <div className="home-social-duration home-duration-list"><h3>Choose your campaign duration</h3>{socialCampaignPackages.map(pack => <Link key={pack.name} to="/social-media-packages-sri-lanka"><b>{pack.name}</b><span>{pack.best}</span><strong>{pack.price}</strong><ArrowRight size={15} /></Link>)}</div>
              <div className="home-social-campaign-actions"><Link to="/social-media-campaigns-sri-lanka" className="home-social-campaign-cta">See inside Social Campaigns <ArrowRight size={18} /></Link><Link to="/social-media-packages-sri-lanka">Compare campaign packages <ArrowRight size={15} /></Link></div>
              <small>Channel mix depends on the package. Email, SMS and WhatsApp outreach is included in the 3- and 4-week plans; results vary.</small>
            </div>
            <div className="home-social-campaign-visual">
              <Link to="/social-media-campaigns-sri-lanka" className="home-social-preview-link" aria-label="Preview the Social Media Marketing Campaign">
              <div className="home-social-ad-header"><span><UserRound size={18} /></span><div><b>Your business</b><small>Sponsored campaign · Example</small></div><Share2 size={18} /></div>
              <div className="home-social-campaign-offer"><span><Share2 size={18} /> SOCIAL-FIRST. MULTI-CHANNEL.</span><b>Your offer.<br /><em>Beyond the scroll.</em></b><small>One message. A coordinated campaign.</small><span className="home-social-ad-button">Discover the campaign <ArrowRight size={16} /></span></div>
              <div className="home-social-ad-footer"><span>Creative + targeting + amplification</span><ArrowRight size={18} /></div>
              </Link>
              <div className="home-social-campaign-connector"><ArrowRight size={17} /><span>Boost + amplify + follow up</span></div>
              <div className="home-social-campaign-channels">{[{ Icon: Share2, label: "Social ads", detail: "Boost your offer" }, { Icon: Globe, label: "Findit.lk", detail: "Add visibility" }, { Icon: Mail, label: "Email", detail: "Reach opted-in inboxes" }, { Icon: Smartphone, label: "SMS", detail: "Send a timely reminder" }, { Icon: MessageSquare, label: "WhatsApp", detail: "Share a visual offer" }, { Icon: Radar, label: "Remarketing", detail: "Reconnect with interest" }].map(({ Icon, label, detail }) => <div key={label}><Icon size={20} /><b>{label}</b><span>{detail}</span></div>)}</div>
              <small className="home-social-campaign-caption">Supporting channels shown across available plans—not every channel in every package.</small>
            </div>
          </article>
  </div></section>
);

export default ServicesSection;
