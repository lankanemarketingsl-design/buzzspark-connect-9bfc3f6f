import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { moneyLinksForHub } from "@/data/moneyServicePages";
import { SEO_PILLAR, seoHubGroups } from "@/data/seoInternalLinks";

/** Related-service links added to existing hub pages (additive only). */
const MoneyHubLinks = ({ hub, heading = "More related services" }: { hub: string; heading?: string }) => {
  const links = moneyLinksForHub(hub);
  if (!links.length) return null;
  const groups = hub === SEO_PILLAR.to ? seoHubGroups() : [{ heading, links }];
  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-6">{hub === SEO_PILLAR.to ? "Explore SEO and AI search services" : heading}</h2>
      {groups.map((group) => <div key={group.heading} className="mb-8">
      {groups.length > 1 && <h3 className="font-heading text-lg font-semibold mb-4">{group.heading}</h3>}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {group.links.map((l) => (
          <Link key={l.to} to={l.to} className="flex items-center justify-between gap-3 p-5 rounded-2xl bg-card border border-border hover:border-accent/50 transition-colors">
            <span className="font-medium">{l.label}</span>
            <ArrowRight className="w-4 h-4 text-accent shrink-0" />
          </Link>
        ))}
      </div>
      </div>)}
    </section>
  );
};

export default MoneyHubLinks;
