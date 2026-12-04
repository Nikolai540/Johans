import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { preload } from "react-dom";

import { CookieBanner } from "@/components/CookieBanner";
import { businessGraph, JsonLd } from "@/components/JsonLd";
import { openGraph } from "@/lib/meta";
import { site } from "@/lib/site";

import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "300 700",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
  preload: true,
});

const title = "Entkernung & Entrümpelung Landsberg am Lech | J&L Bauprojekte";
const description =
  "Abbruch, Entkernung, Entrümpelung, Asbestsanierung nach TRGS 519 und Renovierung aus einer Hand. In Landsberg am Lech, Kaufering, Buchloe, Augsburg, Schongau, am Ammersee und im Allgäu. Festpreis nach kostenloser Besichtigung.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  applicationName: site.name,
  keywords: [
    "Entkernung Landsberg am Lech",
    "Entrümpelung Landsberg",
    "Haushaltsauflösung Landsberg",
    "Renovierung Landsberg",
    "Trockenbau Landsberg",
    "Vinylboden verlegen Landsberg",
    "Umzug Landsberg",
    "Entrümpelung Buchloe",
    "Entkernung Augsburg",
    "Entrümpelung Schongau",
    "Renovierung Kaufbeuren",
  ],
  openGraph: openGraph("/", title, description),
  // Titel, Text und Bild der Karte leitet Next je Seite aus openGraph ab
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: true, email: true, address: true },
  other: {
    "geo.region": "DE-BY",
    "geo.placename": "Landsberg am Lech",
    "geo.position": `${site.branch.geo.latitude};${site.branch.geo.longitude}`,
    ICBM: `${site.branch.geo.latitude}, ${site.branch.geo.longitude}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#1f1e1c",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Kohleputz der Navbar ist auf jeder Seite sofort sichtbar, das CSS würde ihn erst spät anfordern. Gleiche Grenze wie in globals.css.
  preload("/images/allgemein/kohleputz-kachel.webp", { as: "image", media: "(min-width: 64rem)" });
  preload("/images/allgemein/kohleputz-kachel-2048.webp", { as: "image", media: "(max-width: 63.999rem)" });
  return (
    <html lang="de" className={inter.variable} suppressHydrationWarning>
      <head>
        <JsonLd data={businessGraph()} />
      </head>
      <body>
        {children}
        <CookieBanner />
        {/* Einblendung beim Scrollen, startet unabhängig von React */}
        <script async src="/reveal.js" />
      </body>
    </html>
  );
}
