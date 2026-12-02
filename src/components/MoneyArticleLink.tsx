import { Link } from "react-router-dom";

/** One natural in-text link from an existing article to a matching service page (additive only). */
const MoneyArticleLink = ({ before, anchor, to, after = "." }: { before: string; anchor: string; to: string; after?: string }) => (
  <div className="container mx-auto px-4 max-w-4xl">
    <p className="text-muted-foreground leading-relaxed my-8">
      {before} <Link to={to} className="text-accent underline-offset-4 hover:underline">{anchor}</Link>{after}
    </p>
  </div>
);

export default MoneyArticleLink;
