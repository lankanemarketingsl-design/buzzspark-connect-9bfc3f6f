import { Link } from "react-router-dom";
import { SEO_PILLAR, seoLinksFor } from "@/data/seoInternalLinks";

const SeoContextLinks = ({ route }: { route: string }) => {
  const links = seoLinksFor(route);
  if (!links.length) return null;
  return (
    <section className="my-8" aria-label="Related search services">
      <h2 className="font-heading text-xl font-semibold mb-4">Related search services</h2>
      <p className="text-muted-foreground leading-relaxed mb-4">
        For the complete strategy, explore our <Link to={SEO_PILLAR.to} className="text-accent hover:underline">{SEO_PILLAR.label}</Link>.
      </p>
      <ul className="space-y-3 text-muted-foreground leading-relaxed">
        {links.map((link) => <li key={link.to}>{link.before} <Link to={link.to} className="text-accent hover:underline">{link.label}</Link>.</li>)}
      </ul>
    </section>
  );
};
export default SeoContextLinks;
