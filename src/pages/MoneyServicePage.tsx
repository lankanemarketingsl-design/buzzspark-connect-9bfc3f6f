import { Link, useLocation } from "react-router-dom";
import { ArrowRight, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import NotFound from "@/pages/NotFound";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { moneyPageBySlug, type MoneyPage } from "@/data/moneyServicePages";
import { moneyExtras } from "@/data/moneyPageExtras";
import { moneyGuides } from "@/data/moneyPageGuides";
import SeoContextLinks from "@/components/SeoContextLinks";
import { isSeoService, seoLinksFor } from "@/data/seoInternalLinks";

const SITE = "https://buzzconnect.lk";
const wa = (text: string) => `https://wa.me/94771437707?text=${encodeURIComponent(text)}`;
const Label = ({ children }: { children: React.ReactNode }) => (
  <span className="text-xs font-semibold tracking-wider uppercase text-accent">{children}</span>
);

const Body = ({ page }: { page: MoneyPage }) => {
  const canonical = `${SITE}/${page.slug}`;
  const ex = moneyExtras[page.slug];
  const guide = moneyGuides[page.slug];
  const allFaqs = [...page.faqs, ...(ex?.faqs ?? [])];
  const seoService = isSeoService(`/${page.slug}`);
  const related = [...new Map([page.hub, ...page.related].filter((link) => link.to !== `/${page.slug}`).map((link) => [link.to, link])).values()];
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <SEOHead
        title={page.metaTitle}
        description={page.metaDescription}
        canonical={canonical}
        keywords={page.keywords}
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: page.hub.label, url: page.hub.to },
          { name: page.navLabel, url: `/${page.slug}` },
        ]}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: page.h1,
            serviceType: page.serviceType,
            description: page.answer,
            url: canonical,
            areaServed: { "@type": "Country", name: "Sri Lanka" },
            provider: { "@type": "Organization", name: "Buzz Connect", url: SITE, telephone: "+94771437707" },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: allFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />

      <section className="gradient-hero text-primary-foreground py-12 sm:py-20">
        <div className="container mx-auto px-4">
          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-primary-foreground/60 mb-6 flex flex-wrap gap-2">
            <Link to="/" className="hover:text-accent">Home</Link><span>/</span>
            <Link to={page.hub.to} className="hover:text-accent">{page.hub.label}</Link><span>/</span>
            <span className="text-accent">{page.navLabel}</span>
          </nav>
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-accent/15 text-accent border border-accent/30 mb-4">
              {page.navLabel} · Sri Lanka
            </span>
            <h1 className="font-heading text-2xl sm:text-3xl lg:text-5xl font-bold mb-4">{page.h1}</h1>
            <p className="text-primary-foreground/80 text-sm sm:text-lg leading-relaxed mb-6">{page.answer}</p>
            <div className="flex flex-wrap gap-3">
              <a href={wa(page.waText)} target="_blank" rel="noopener noreferrer" data-selected-service={page.serviceType}>
                <Button variant="hero" size="lg">Get a Quote on WhatsApp <ArrowRight className="ml-2 w-4 h-4" /></Button>
              </a>
              <a href="tel:+94771437707">
                <Button variant="hero-outline" size="lg"><Phone className="mr-2 w-4 h-4" /> 077 143 7707</Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 sm:py-16 space-y-14 sm:space-y-20">
        <section>
          <Label>Overview</Label>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold mt-2 mb-4">{page.navLabel} by Buzz Connect</h2>
          <div className="max-w-4xl space-y-4 text-muted-foreground leading-relaxed">
            {page.intro.map((p) => <p key={p}>{p}</p>)}
          </div>
          {seoLinksFor(`/${page.slug}`).length > 0 && <SeoContextLinks route={`/${page.slug}`} />}
          {ex && (
            <div className="mt-8 grid lg:grid-cols-2 gap-5">
              <div className="p-6 rounded-2xl bg-card border border-accent/30">
                <h3 className="font-heading font-semibold mb-3">Key takeaways</h3>
                <ul className="space-y-2">{ex.takeaways.map((t) => <li key={t} className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />{t}</li>)}</ul>
              </div>
              <div className="p-6 rounded-2xl bg-card border border-border">
                <h3 className="font-heading font-semibold mb-3">Who this is for</h3>
                <ul className="space-y-2">{ex.whoFor.map((t) => <li key={t} className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />{t}</li>)}</ul>
              </div>
            </div>
          )}
        </section>

        <section>
          <Label>Services</Label>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold mt-2 mb-6">{page.servicesHeading}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {page.services.map((s) => (
              <div key={s.title} className="p-6 rounded-2xl bg-card border border-border">
                <h3 className="font-heading font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {guide && (
          <section>
            <Label>Guide</Label>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold mt-2 mb-2">{guide.heading}</h2>
            <p className="text-sm text-muted-foreground mb-8">Also searched as: {guide.alsoSearched.join(" · ")}</p>
            <div className="max-w-4xl space-y-10">
              {guide.blocks.map((b) => (
                <article key={b.h}>
                  <h3 className="font-heading text-xl font-semibold mb-3">{b.h}</h3>
                  <div className="space-y-3 text-muted-foreground leading-relaxed">{b.p.map((t) => <p key={t}>{t}</p>)}</div>
                  {b.links && (
                    <p className="mt-3 text-sm">
                      <span className="text-muted-foreground">Read more: </span>
                      {b.links.map((l, i) => (
                        <span key={l.to}>{i > 0 && " · "}<Link to={l.to} className="text-accent hover:underline">{l.label}</Link></span>
                      ))}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        <section>
          <Label>Packages</Label>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold mt-2 mb-6">{page.navLabel} packages</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {page.packages.map((p) => (
              <div key={p.name} className="p-6 rounded-2xl bg-card border border-border flex flex-col">
                <h3 className="font-heading text-xl font-bold">{p.name}</h3>
                <p className="text-sm text-muted-foreground mt-1 mb-3">{p.bestFor}</p>
                <p className="font-heading text-lg font-semibold text-accent mb-4">Price on request</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {p.items.map((i) => (
                    <li key={i} className="flex gap-2 text-sm"><CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />{i}</li>
                  ))}
                </ul>
                <a href={wa(`${page.waText} (${p.name} package)`)} target="_blank" rel="noopener noreferrer" data-selected-service={`${page.serviceType} ${p.name}`}>
                  <Button variant="outline" className="w-full">Request {p.name} price</Button>
                </a>
              </div>
            ))}
          </div>
        </section>

        <section>
          <Label>Process</Label>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold mt-2 mb-6">How we work</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {page.process.map((s, i) => (
              <li key={s.step} className="p-6 rounded-2xl bg-card border border-border">
                <span className="text-accent font-heading font-bold">0{i + 1}</span>
                <h3 className="font-heading font-semibold mt-1 mb-2">{s.step}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {ex && (
          <section>
            <Label>Compare</Label>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold mt-2 mb-6">{ex.compare.heading}</h2>
            <div className="overflow-x-auto rounded-2xl border border-border">
              <table className="w-full text-sm text-left min-w-[560px]">
                <thead className="bg-card"><tr>{ex.compare.cols.map((c) => <th key={c} scope="col" className="p-4 font-heading font-semibold">{c}</th>)}</tr></thead>
                <tbody>{ex.compare.rows.map((r) => <tr key={r.join()} className="border-t border-border">{r.map((c, i) => <td key={i} className="p-4 text-muted-foreground">{c}</td>)}</tr>)}</tbody>
              </table>
            </div>
          </section>
        )}

        {ex && (
          <section>
            <Label>Checklist</Label>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold mt-2 mb-6">Questions to ask before you hire</h2>
            <ol className="max-w-4xl space-y-3 list-decimal pl-5 text-muted-foreground">{ex.checklist.map((c) => <li key={c}>{c}</li>)}</ol>
          </section>
        )}

        <section>
          <Label>FAQ</Label>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold mt-2 mb-6">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="max-w-4xl">
            {allFaqs.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`}>
                <AccordionTrigger className="text-left font-heading">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <a href={wa(page.waText)} target="_blank" rel="noopener noreferrer" className="inline-block mt-6" data-selected-service={page.serviceType}>
            <Button><MessageCircle className="mr-2 w-4 h-4" /> Ask us on WhatsApp</Button>
          </a>
        </section>

        <section>
          <Label>Related</Label>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold mt-2 mb-6">Related services</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(seoService ? related.filter((link) => !isSeoService(link.to) && link.to !== page.hub.to) : related).map((s) => (
              <Link key={s.to} to={s.to} className="flex items-center justify-between gap-3 p-5 rounded-2xl bg-card border border-border hover:border-accent/50 transition-colors">
                <span className="font-medium">{s.label}</span>
                <ArrowRight className="w-4 h-4 text-accent shrink-0" />
              </Link>
            ))}
          </div>
          {ex && (
            <>
              <h3 className="font-heading text-xl font-semibold mt-10 mb-4">Helpful guides</h3>
              <ul className="flex flex-wrap gap-3">{ex.guides.map((g) => <li key={g.to}><Link to={g.to} className="inline-flex items-center gap-1 text-sm text-accent hover:underline">{g.label} <ArrowRight className="w-3.5 h-3.5" /></Link></li>)}</ul>
            </>
          )}
          <p className="mt-8 text-xs text-muted-foreground">Last reviewed: December 2026 · Buzz Connect, Sri Lanka</p>
        </section>
      </div>
    </div>
  );
};

const MoneyServicePage = () => {
  const { pathname } = useLocation();
  const page = moneyPageBySlug(pathname.replace(/^\/|\/$/g, ""));
  return page ? <Body page={page} /> : <NotFound />;
};

export default MoneyServicePage;
