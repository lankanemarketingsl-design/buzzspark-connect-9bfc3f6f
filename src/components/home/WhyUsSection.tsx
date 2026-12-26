import { motion } from "framer-motion";
import { Award, Globe, Share2, LinkIcon, Plus } from "lucide-react";

const faqTopics = [
  { id: "about", title: "About Buzz Connect", description: "Our team, services and how to get started.", questions: [] as string[] },
  { id: "direct", title: "Direct Marketing", description: "Email, SMS and WhatsApp marketing.", questions: ["What is email marketing in Sri Lanka?", "How much does email marketing cost in Sri Lanka?", "Is Buzz Connect the best email marketing company in Sri Lanka?", "How many people can Buzz Connect reach?", "Is SMS marketing effective in Sri Lanka?", "How much do bulk SMS and WhatsApp campaigns cost?", "How does WhatsApp marketing help businesses?", "What is multi-channel marketing?"] },
  { id: "social", title: "Social Media & Google Ads", description: "Platforms, campaign packages and paid advertising.", questions: ["How much do social media marketing packages cost in Sri Lanka?", "Which social media platform is best for my business?", "How much does Google Ads cost in Sri Lanka?", "Is Google Ads better than Facebook Ads?", "Can you run campaigns in Sinhala or Tamil?"] },
  { id: "seo", title: "SEO & AI Search", description: "Organic visibility, AEO, GEO and AI recommendations.", questions: ["Does Buzz Connect offer SEO services?", "How long does SEO take to show results in Sri Lanka?", "What is the difference between SEO and Google Ads?", "What are AEO, GEO and AI SEO?", "Can you get my business recommended by ChatGPT or Google AI?"] },
];

const reasons = [
  {
    icon: Award,
    title: "Experts in the industry",
    desc: "Over 20,000 campaigns completed since 2014 with proven results for all our customers.",
  },
  {
    icon: Globe,
    title: "Reach Out more with Findit.lk",
    desc: "Integrated with Findit.lk to provide maximum visibility and benefits to customers.",
  },
  {
    icon: Share2,
    title: "Social media sharing",
    desc: "All campaigns published on Facebook & Instagram. Special packages include dedicated posts.",
  },
  {
    icon: LinkIcon,
    title: "Landing pages linked with flyers",
    desc: "Add landing page URLs to e-flyers to drive traffic and generate online leads.",
  },
];

const WhyUsSection = ({ faqs = [] }: { faqs?: { q: string; a: string }[] }) => {
  const categorizedQuestions = new Set(faqTopics.flatMap(topic => topic.questions));
  const groups = faqTopics.map(topic => ({ ...topic, faqs: faqs.filter(faq => topic.id === "about" ? !categorizedQuestions.has(faq.q) : topic.questions.includes(faq.q)) }));
  return (
    <section id="whyus" className="home-why py-16 sm:py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-bold tracking-wider uppercase mb-3">Why Choose Us</span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">
            Why Buzz Connect?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="text-center p-6 rounded-xl bg-card shadow-card border border-border hover:border-accent/25 hover:shadow-card-hover transition-all duration-400 group hover:-translate-y-0.5"
            >
              <div className="w-14 h-14 rounded-xl gradient-accent flex items-center justify-center mx-auto mb-4 group-hover:shadow-glow group-hover:scale-105 transition-all duration-300">
                <r.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-foreground mb-2 text-base">{r.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* FAQ */}
        <motion.div
          className="home-faq mt-16 mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-8">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-bold tracking-wider uppercase mb-3">FAQ</span>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground mt-4">Find answers by topic, from your first campaign to search visibility.</p>
          </div>
          <div className="home-faq-layout">
            <nav className="home-faq-nav" aria-label="FAQ topics">
              <span>Browse by topic</span>
              {groups.map((group, i) => <a key={group.id} href={`#faq-${group.id}`}><span>0{i + 1}</span><strong>{group.title}</strong><small>{group.faqs.length}</small></a>)}
            </nav>
            <div className="home-faq-groups">
              {groups.map((group, i) => <section key={group.id} id={`faq-${group.id}`} className="home-faq-group" aria-labelledby={`faq-${group.id}-title`}>
                <div className="home-faq-group-heading"><span>0{i + 1}</span><div><h3 id={`faq-${group.id}-title`}>{group.title}</h3><p>{group.description}</p></div></div>
                {group.faqs.map(faq => <details key={faq.q} className="home-faq-item"><summary>{faq.q}<Plus size={20} aria-hidden="true" /></summary><p>{faq.a}</p></details>)}
              </section>)}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyUsSection;
