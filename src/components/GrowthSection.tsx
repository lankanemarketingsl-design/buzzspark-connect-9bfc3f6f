import { Link } from "react-router-dom";
import { growthSections } from "@/data/growthSections";
import { guideLinksFor } from "@/data/priorityLinks";

const linkClass = "text-accent hover:underline font-semibold";

/** Added guide section for one route. `className` positions it when a page places it itself. */
export const GrowthSection = ({ route, className = "" }: { route: string; className?: string }) => {
  const section = growthSections[route];
  if (!section) return null;
  return (
    <section className={`rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-card ${className}`}>
      <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground mb-3">{section.heading}</h2>
      <p className="text-muted-foreground leading-relaxed">{section.intro}</p>

      {section.table && (
        <div className="mt-5 overflow-x-auto rounded-xl border border-border">
          <table className={`w-full text-sm ${section.table.head.length > 3 ? "min-w-[28rem]" : ""}`}>
            <thead className="bg-secondary text-secondary-foreground">
              <tr>
                {section.table.head.map((cell) => (
                  <th key={cell} scope="col" className="px-3 py-2 text-left font-semibold">{cell}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row) => (
                <tr key={row.cells[0]} className="border-t border-border align-top">
                  {row.cells.map((cell, i) => (
                    <td key={i} className={`px-3 py-2 ${i === 0 ? "font-medium text-foreground" : "text-muted-foreground"}`}>
                      {row.link && row.link.label === cell ? <Link to={row.link.to} className={linkClass}>{cell}</Link> : cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section.blocks && (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {section.blocks.map((block) => (
            <div key={block.title} className="rounded-xl border border-border bg-background p-4">
              <h3 className="font-heading text-sm font-bold text-foreground mb-1">{block.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{block.body}</p>
              {block.link && (
                <p className="mt-2 text-sm"><Link to={block.link.to} className={linkClass}>{block.link.label}</Link></p>
              )}
            </div>
          ))}
        </div>
      )}

      {section.faqs && (
        <div className="mt-6 space-y-4">
          {section.faqs.map((faq) => (
            <div key={faq.q}>
              <h3 className="font-heading text-base font-bold text-foreground mb-1">{faq.q}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      )}

      {section.source && (
        <p className="mt-5 text-xs text-muted-foreground">
          Source: <a href={section.source.url} target="_blank" rel="noopener noreferrer" className={linkClass}>{section.source.label}</a>
        </p>
      )}
    </section>
  );
};

/** Shared slot under every public page: the page's added section and its related links. */
export const PageGrowth = ({ route }: { route: string }) => {
  const section = growthSections[route];
  const showSection = Boolean(section && !section.inline);
  // The homepage places its own row beside the questions.
  const links = route === "/" ? [] : guideLinksFor(route);
  if (!showSection && !links.length) return null;
  return (
    <div className="container mx-auto max-w-4xl px-4 py-10 space-y-6">
      {showSection && <GrowthSection route={route} />}
      {links.length > 0 && (
        <aside aria-label="Related guides" className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <p className="font-heading text-base font-bold text-foreground mb-2">Related guides</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {links.map((link) => (
              <li key={link.to}>
                {link.before} <Link to={link.to} className={linkClass}>{link.anchor}</Link>.
              </li>
            ))}
          </ul>
        </aside>
      )}
    </div>
  );
};
