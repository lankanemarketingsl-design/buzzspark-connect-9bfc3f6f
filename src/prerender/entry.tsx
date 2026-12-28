/**
 * Build-time only: renders one route's page content to markup so the published
 * HTML carries the same text and links visitors see. Loaded by vite.config.ts.
 */
import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PageContent } from "@/App";

export const render = (url: string) =>
  renderToStaticMarkup(
    <QueryClientProvider client={new QueryClient()}>
      <TooltipProvider>
        <StaticRouter location={url}>
          <PageContent />
        </StaticRouter>
      </TooltipProvider>
    </QueryClientProvider>,
  );
