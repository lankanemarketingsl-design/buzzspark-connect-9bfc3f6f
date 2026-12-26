import { Link } from "react-router-dom";
import { Mail, MessageSquare, Smartphone, Globe, Search, PenTool, Monitor, Package, ArrowRight, Target, Share2, Zap, Radar, Linkedin } from "lucide-react";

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
];

const visualKinds: Record<string, string> = {
  "Email Marketing": "email", "SMS Marketing": "sms", "WhatsApp Marketing": "whatsapp",
  "Brand Blast 360": "blast", "Multi Channel Marketing": "multi", "Social Media Marketing": "social",
  "SEO Services": "seo", "Website Designing": "web", "Graphic Designing": "design",
  "Lead Generation": "lead", "Web Advertising & Banners": "banner", "Programmatic Advertising": "programmatic",
};

const ServiceIllustration = ({ kind }: { kind: string }) => (
  <div className={`home-service-art home-art-${kind}`} aria-hidden="true">
    {kind === "email" ? <><div className="home-inbox"><Mail /><div><b>Your next campaign</b><span>Designed to connect.</span></div><span className="home-unread" /></div><div className="home-inbox home-inbox-muted"><Mail /><div><i /><i /></div></div></>
    : kind === "sms" || kind === "whatsapp" ? <><div className="home-chat">{kind === "sms" ? <Smartphone /> : <MessageSquare />}<span>Your brand. Their inbox.</span></div><div className="home-chat home-chat-reply">Let's start a conversation <span>✓✓</span></div></>
    : kind === "social" ? <div className="home-platforms">{["Facebook", "Instagram", "TikTok", "LinkedIn"].map((name) => <div key={name}><b>{name === "Facebook" ? "f" : name === "Instagram" ? "◎" : name === "TikTok" ? "♪" : "in"}</b><span>{name}</span></div>)}</div>
    : kind === "web" ? <div className="home-browser"><div className="home-browser-bar"><i /><i /><i /></div><div className="home-browser-layout"><div><b>Your business,<br />beautifully online.</b><i /></div><span /><span /></div></div>
    : kind === "seo" ? <div className="home-search-visual"><div><Search />Your business, discovered</div><i /><i /><i /><span>Search visibility · Illustration</span></div>
    : kind === "design" ? <div className="home-design-shapes"><i /><i /><i /><i /></div>
    : kind === "blast" ? <div className="home-blast-network"><div className="home-blast-center"><Zap /><b>Brand Blast <strong>360</strong></b><span>One campaign. Five channels.</span></div><div className="home-blast-channels">{[{ Icon: Mail, label: "Email" }, { Icon: Share2, label: "Facebook" }, { Icon: Linkedin, label: "LinkedIn" }, { Icon: Globe, label: "Findit.lk" }, { Icon: Radar, label: "Remarketing" }].map(({ Icon, label }) => <div key={label}><Icon /><span>{label}</span></div>)}</div></div>
    : kind === "multi" ? <div className="home-channel-flow"><span>One campaign</span><ArrowRight /><div>{[Mail, Smartphone, MessageSquare, Globe, Share2].map((Icon, i) => <Icon key={i} />)}</div></div>
    : kind === "lead" ? <div className="home-simple-art"><Target /><span>Connect with your next customer</span></div>
    : kind === "banner" ? <div className="home-banner-art"><Globe /><b>Your brand belongs here.</b></div>
    : <div className="home-publisher-art"><Radar /><span>FindIt.lk</span><span>Studyway.lk</span><span>YouJobs.lk</span></div>}
  </div>
);

const ServicesSection = () => {
  const order = ["Brand Blast 360", "Email Marketing", "SMS Marketing", "WhatsApp Marketing", "Multi Channel Marketing", "Social Media Marketing", "SEO Services", "Website Designing", "Graphic Designing", "Lead Generation", "Web Advertising & Banners", "Programmatic Advertising"];
  return (
    <section id="services" className="home-services">
      <div className="container mx-auto px-4">
        <div className="home-section-heading">
          <span className="home-eyebrow">Our Services</span>
          <h2>Complete Digital Marketing Solutions</h2>
          <p>From email marketing Sri Lanka to SMS marketing Sri Lanka and WhatsApp marketing Sri Lanka — everything you need to grow your business</p>
        </div>
        <div className="home-service-grid">
          {order.map((title) => {
            const s = services.find((item) => item.title === title)!;
            const kind = visualKinds[title];
            return <article key={s.title} className={`home-service-card home-service-${kind}`}>
              {s.highlight && <span className="home-popular">{kind === "blast" ? "Featured campaign" : "Popular"}</span>}
              <ServiceIllustration kind={kind} />
              <div className="home-service-copy">
                {kind === "blast" && <span className="home-blast-eyebrow">Your brand. Every channel.</span>}
                <h3><Link to={s.path}>{s.title}</Link></h3>
                <p>{s.description}</p>
                <ul>{s.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                <Link to={s.path} className="home-service-link">Explore {s.title} <ArrowRight size={18} /></Link>
              </div>
            </article>;
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
