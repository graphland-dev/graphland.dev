import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { MENU } from "@/components/site/menu";
import { site } from "@/lib/content";
import { JsonLd, organizationLd, websiteLd } from "@/lib/seo";
import displayFont from "@/styles/fonts/newsreader-latin-400-italic.woff2?url";
import styles from "@/styles/globals.css?url";

export const Route = createRootRoute({
  // Titles and descriptions belong to the pages: see pageMeta, privateMeta and NotFoundPage.
  head: () => ({
    meta: [{ charSet: "utf-8" }, { name: "viewport", content: "width=device-width, initial-scale=1" }, { name: "theme-color", content: "#fcfdf6" }],
    links: [
      { rel: "stylesheet", href: styles },
      // The one italic phrase in the headlines.
      { rel: "preload", href: displayFont, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", href: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-icon.png" },
      { rel: "alternate", type: "application/rss+xml", title: `${site.name} blog`, href: "/blog/feed.xml" },
    ],
  }),
  shellComponent: Document,
});

function Document({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        <a href="#main" className="sr-only z-[60] rounded-full bg-gray-900 px-5 py-3 text-white focus:not-sr-only focus:!fixed focus:left-4 focus:top-4">Skip to content</a>
        <Header menu={MENU} />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={organizationLd} />
        <JsonLd data={websiteLd} />
        <Scripts />
      </body>
    </html>
  );
}
