import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, MessageSquare, Smartphone, PhoneCall, Globe, Search, Monitor, PenTool, Share2 } from "lucide-react";
import HeroDistributionCard from "@/components/home/HeroDistributionCard";

const stats = [
  { num: "350K+", label: "Email Database" },
  { num: "25K+", label: "Campaigns Sent" },
  { num: "1,500+", label: "Happy Clients" },
  { num: "10+", label: "Years Experience" },
];
const channels = [
  { icon: Mail, label: "Email", path: "/email-marketing" },
  { icon: MessageSquare, label: "WhatsApp", path: "/whatsapp-marketing" },
  { icon: Smartphone, label: "SMS", path: "/sms-marketing" },
  { icon: Globe, label: "Findit.lk", path: "/online-advertising-sri-lanka" },
  { icon: Share2, label: "Social Media", path: "/social-media-marketing-sri-lanka" },
  { icon: Search, label: "SEO", path: "/seo-sri-lanka" },
  { icon: Monitor, label: "Web Design", path: "/website-design-sri-lanka" },
  { icon: PenTool, label: "Graphic Design", path: "/graphic-designing-in-sri-lanka" },
  { icon: Search, label: "Google Ads", path: "/google-ads-sri-lanka" },
];

const HeroSection = () => (
  <section className="home-hero">
    <div className="container mx-auto px-4">
      <div className="home-hero-layout">
        <div className="home-hero-copy">
          <span className="home-hero-badge"><span />No.1 Short-Term Marketing Company in Sri Lanka</span>
          <h1><span>#1 Email Marketing, SMS Marketing, WhatsApp Marketing &amp; Social Media Marketing Company in Sri Lanka —</span>{" "}<strong>reach 1,000,000+ real people in 24 hours, on every channel</strong>.</h1>
          <p>Buzz Connect is a leading multi-channel marketing platform in Sri Lanka, offering Email Marketing, SMS Marketing, and WhatsApp Marketing solutions combined with Findit.lk to help businesses expand reach, improve customer engagement, and drive targeted marketing results.</p>
          <div className="home-hero-channels">{channels.map((ch) => <Link key={ch.label} to={ch.path}><ch.icon size={15} />{ch.label}</Link>)}</div>
          <div className="home-hero-actions">
            <a data-selected-service="your services" href="https://wa.me/94771437707?text=Hi%20Buzz%20Connect%2C%20I%27m%20interested%20in%20your%20marketing%20services." target="_blank" rel="noopener noreferrer"><Button variant="hero" size="lg">Start Your Campaign <ArrowRight className="ml-2 w-4 h-4" /></Button></a>
            <Link to="/contact-us"><Button variant="hero-outline" size="lg"><PhoneCall className="mr-2 w-4 h-4" />Free Consultation</Button></Link>
          </div>
          <div className="home-hero-discover"><span>Find the right service for your business</span><a href="#services">Browse all services <ArrowRight size={14} /></a><a href="#home-brand-blast">Brand Blast 360 <ArrowRight size={14} /></a><a href="#home-social-campaign">Social Media Campaigns <ArrowRight size={14} /></a></div>
        </div>
        <div className="home-hero-visual"><div className="home-visual-label"><span />ONE MESSAGE. EVERY CHANNEL.</div><HeroDistributionCard /></div>
      </div>
      <div className="home-hero-stats">{stats.map((stat) => <div key={stat.label}><strong>{stat.num}</strong><span>{stat.label}</span></div>)}</div>
    </div>
  </section>
);
export default HeroSection;
