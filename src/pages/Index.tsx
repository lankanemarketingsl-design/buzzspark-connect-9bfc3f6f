import { Link } from "react-router-dom";
import "@/components/home/homepage.css";
import HeroSection from "@/components/home/HeroSection";
import IntroductionSection from "@/components/home/IntroductionSection";
import ServicesSection, { SocialCampaignSection } from "@/components/home/ServicesSection";
import AboutSection from "@/components/home/AboutSection";
import { priorityTargets } from "@/data/priorityLinks";
import WhyUsSection from "@/components/home/WhyUsSection";
import CompetitorComparison from "@/components/home/CompetitorComparison";
import ContactSection from "@/components/home/ContactSection";
import CTABanner from "@/components/home/CTABanner";
import BrandAwarenessWidget from "@/components/home/BrandAwarenessWidget";
import IndustriesSection from "@/components/home/IndustriesSection";
import TrustStrip from "@/components/home/TrustStrip";
import LogoCarousel from "@/components/home/LogoCarousel";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import SEOHead from "@/components/SEOHead";
import { useMemo } from "react";

const homeFaqs = [
  { q: "What is Buzz Connect?", a: "Buzz Connect is a digital marketing agency based in Colombo, Sri Lanka, founded in 2014. It is best known for email, SMS and WhatsApp marketing, and also runs social media marketing, Google Ads, SEO, website design and graphic design. It has worked with 1,500+ businesses." },
  { q: "What services does Buzz Connect offer?", a: "Buzz Connect offers email marketing, SMS marketing, WhatsApp marketing, social media marketing, Google Ads and online advertising, SEO, graphic design, website design, lead generation, programmatic advertising and multi-channel campaigns in Sri Lanka." },
  { q: "Why choose Buzz Connect?", a: "Buzz Connect offers one of the largest marketing databases and cost-effective solutions in Sri Lanka. You get email, SMS, WhatsApp, social media, Google Ads and SEO from one team, plus exclusive Findit.lk integration and 10+ years of experience." },
  { q: "How much does digital marketing cost in Sri Lanka?", a: "It depends on the channel and campaign scope. At Buzz Connect, email campaigns start from LKR 6,000 and a one-week social media campaign package is LKR 20,000. Ask for a quote for your chosen channels, audience and creative requirements." },
  { q: "How fast can a campaign go live?", a: "Timing depends on the channel, audience, approved artwork and campaign requirements. Contact Buzz Connect to confirm the earliest launch date for your campaign." },
  { q: "Which industries does Buzz Connect serve?", a: "Hotels, restaurants, real estate, education, finance, fashion, events, recruitment, healthcare, retail and automotive, among others. Each has its own campaign packages." },
  { q: "Do you work with businesses outside Colombo?", a: "Yes. Buzz Connect works with businesses across Sri Lanka, including Kandy, Galle, Jaffna, Negombo, Kurunegala and Matara. Campaigns can target one city or the whole island." },
  { q: "What is email marketing in Sri Lanka?", a: "Email marketing is a strategy used by businesses to send targeted messages directly to customer inboxes. In Sri Lanka it is used for promotions, education intakes, product launches and brand awareness." },
  { q: "How much does email marketing cost in Sri Lanka?", a: "Buzz Connect offers email marketing packages starting from LKR 6,000 for a single campaign reaching 350,000+ corporate subscribers." },
  { q: "Is Buzz Connect the best email marketing company in Sri Lanka?", a: "Buzz Connect provides email marketing in Sri Lanka, with over a decade of experience and a corporate email database. Compare providers by audience relevance, campaign support and reporting rather than relying on a “best” claim." },
  { q: "How many people can Buzz Connect reach?", a: "Buzz Connect offers email, SMS, WhatsApp and Findit.lk campaign audiences across Sri Lanka. The available audience depends on your selected package and targeting. Channel audiences may overlap, so adding their totals does not represent unique people reached." },
  { q: "Is SMS marketing effective in Sri Lanka?", a: "Yes, SMS marketing has one of the highest open rates and is highly effective for promotions and alerts. It works best for urgent, time-sensitive offers." },
  { q: "How much do bulk SMS and WhatsApp campaigns cost?", a: "Bulk SMS and WhatsApp campaign costs depend on the number of contacts, message format and campaign scope. Ask Buzz Connect for a quote and confirm minimum audience requirements before booking." },
  { q: "How does WhatsApp marketing help businesses?", a: "WhatsApp marketing allows real-time communication with customers, improving engagement and conversions. You can send images, videos and flyers, and customers can reply straight away." },
  { q: "What is multi-channel marketing?", a: "Multi-channel marketing is a strategy that combines email, SMS, WhatsApp, and web advertising to reach customers across multiple platforms simultaneously for maximum engagement." },
  { q: "How much do social media marketing packages cost in Sri Lanka?", a: "Buzz Connect social media packages are LKR 20,000 for 1 week, LKR 35,000 for 2 weeks, LKR 75,000 for 3 weeks including a professional video, and LKR 100,000 for 4 weeks." },
  { q: "Which social media platform is best for my business?", a: "It depends on your customer. Facebook suits broad local reach, Instagram suits visual products, TikTok suits short-form discovery and LinkedIn suits professional audiences." },
  { q: "How much does Google Ads cost in Sri Lanka?", a: "Google Ads costs depend on your keywords, industry, competition and campaign goals. Advertising spend is separate from campaign-management fees. Ask Buzz Connect for a recommended budget based on your business rather than treating a cost-per-click estimate as a fixed price." },
  { q: "Is Google Ads better than Facebook Ads?", a: "They do different jobs. Google Ads reaches people who are already searching for what you sell, so it suits lead generation. Facebook Ads builds awareness and interest. Most businesses get the best results from both." },
  { q: "Can you run campaigns in Sinhala or Tamil?", a: "Yes. Google Ads can be targeted in Sinhala and Tamil, and Buzz Connect can create multilingual campaigns with ad copy written for each audience." },
  { q: "Does Buzz Connect offer SEO services?", a: "Yes, Buzz Connect provides professional SEO services in Sri Lanka including keyword research, on-page optimization, technical SEO, content creation, and link building." },
  { q: "How long does SEO take to show results in Sri Lanka?", a: "SEO takes time, and the pace depends on your competition, website condition and the work required. Progress is usually assessed over several months. No provider can guarantee a specific ranking or results date." },
  { q: "What is the difference between SEO and Google Ads?", a: "SEO earns free, long-term visibility by improving your rankings. Google Ads buys immediate visibility and stops when you stop paying. Many businesses use Google Ads for quick leads while SEO builds up." },
  { q: "What are AEO, GEO and AI SEO?", a: "They are ways of helping AI tools find and quote your business. Answer engine optimization (AEO) targets direct answers, such as Google AI Overviews. Generative engine optimization (GEO) targets tools such as ChatGPT, Gemini and Perplexity. AI SEO covers both and builds on normal SEO." },
  { q: "Can you get my business recommended by ChatGPT or Google AI?", a: "No one can guarantee that. Buzz Connect improves the signals AI tools rely on, such as clear pages, direct answers, schema and trusted mentions, and tracks whether your business appears for your key questions." },
];

const Index = () => {
  const jsonLd = useMemo(() => [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Buzz Connect",
      alternateName: "Buzz Connect Sri Lanka",
      url: "https://buzzconnect.lk",
      logo: "https://buzzconnect.lk/logo.png",
      description: "Sri Lanka's leading multi-channel marketing agency providing email marketing, SMS marketing, WhatsApp marketing, SEO, online advertising, graphic design and website design services.",
      foundingDate: "2014",
      areaServed: { "@type": "Country", name: "Sri Lanka" },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Colombo",
        addressCountry: "LK",
      },
      sameAs: [
        "https://www.facebook.com/buzzconnect.lk",
        "https://www.linkedin.com/company/buzz-connect",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: "Digital Marketing",
      provider: { "@type": "Organization", name: "Buzz Connect", url: "https://buzzconnect.lk" },
      areaServed: { "@type": "Country", name: "Sri Lanka" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Buzz Connect Marketing Services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Email Marketing Sri Lanka", description: "Reach 350,000+ corporate email subscribers across Sri Lanka." }, priceCurrency: "LKR", price: "6000" },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "SMS Marketing Sri Lanka", description: "Bulk SMS marketing to 600,000+ contacts across Sri Lanka." } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "WhatsApp Marketing Sri Lanka", description: "WhatsApp broadcast campaigns to reach customers instantly." } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO Services Sri Lanka", description: "Professional SEO including keyword research, on-page, technical SEO and link building." } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Online Advertising Sri Lanka", description: "Google Ads, web banner advertising and Findit.lk display network." } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website Design Sri Lanka", description: "Responsive, SEO-friendly website design and development." } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Graphic Design Sri Lanka", description: "Brand identity, marketing creatives and print design." } },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Buzz Connect",
      url: "https://buzzconnect.lk",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://buzzconnect.lk/?s={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: homeFaqs.map(f => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ], []);

  return (
    <div className="home-refresh pt-14 sm:pt-16">
      <SEOHead
        title="Email Marketing Sri Lanka, SMS Marketing, WhatsApp Marketing"
        description="Buzz Connect is the No.1 provider of email marketing Sri Lanka, SMS marketing Sri Lanka, WhatsApp marketing Sri Lanka & SEO packages Sri Lanka."
        canonical="/"
        keywords="email marketing sri lanka, sms marketing sri lanka, whatsapp marketing sri lanka, seo services sri lanka, multi channel marketing sri lanka, digital marketing colombo, bulk email sri lanka, bulk sms sri lanka, online advertising sri lanka, website design sri lanka"
        breadcrumbs={[{ name: "Home", url: "/" }]}
        jsonLd={jsonLd}
      />
      <HeroSection />
      <TrustStrip />
      <ServicesSection />
      <LogoCarousel />
      <SocialCampaignSection />
      <IndustriesSection />
      <IntroductionSection />
      <AboutSection />
      <BrandAwarenessWidget />
      <TestimonialsSection />
      <CompetitorComparison />
      <WhyUsSection faqs={homeFaqs} />
      <nav aria-label="Popular services and guides" className="home-popular-guides container mx-auto max-w-4xl px-4 py-8 text-center">
        <p className="font-heading text-base font-bold text-foreground mb-4">Popular services and guides</p>
        <ul className="flex flex-wrap justify-center gap-2">
          {priorityTargets.filter((t) => t.from.includes("/")).map((t) => (
            <li key={t.to}>
              <Link to={t.to} className="inline-block rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground hover:border-accent hover:text-accent">
                {t.anchor}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <CTABanner
        headline="Ready to Grow Your Business?"
        subtext="Chat with us on WhatsApp and get a free consultation for your next marketing campaign."
        buttonText="Chat on WhatsApp"
        variant="navy"
      />
      <ContactSection homepage />
    </div>
  );
};

export default Index;
