import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Newsreader } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { MENU } from "@/components/site/menu";
import { site } from "@/lib/content";
import { JsonLd, organizationLd, websiteLd } from "@/lib/seo";
import "./globals.css";

const bangla = Hind_Siliguri({ subsets: ["bengali"], variable: "--font-bangla", weight: ["400", "600"], preload: false });
/** One italic phrase in the home page headline. */
const display = Newsreader({ subsets: ["latin"], style: "italic", weight: "400", variable: "--font-newsreader" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { types: { "application/rss+xml": "/blog/feed.xml" } },
};
export const viewport: Viewport = { themeColor: "#fcfdf6" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${bangla.variable} ${display.variable}`}>
      <body>
        <a href="#main" className="sr-only z-[60] rounded-full bg-gray-900 px-5 py-3 text-white focus:not-sr-only focus:!fixed focus:left-4 focus:top-4">Skip to content</a>
        <Header menu={MENU} />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={organizationLd} />
        <JsonLd data={websiteLd} />
      </body>
    </html>
  );
}
