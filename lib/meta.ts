import type { Metadata } from "next";

import { site } from "./site";

const shareImage = { url: "/images/allgemein/landsberg-lechwehr.jpg", width: 1920, height: 989, alt: "Lechwehr in Landsberg am Lech" };

/** Open-Graph-Angaben einer Seite. Next übernimmt openGraph aus dem Layout nur ganz oder gar nicht,
 *  deshalb stehen Vorschaubild und Seitenname hier für jede Seite. Die Twitter-Karte leitet Next daraus ab. */
export const openGraph = (url: string, title: string, description: string, type: "website" | "article" = "website"): Metadata["openGraph"] => ({
  type,
  locale: "de_DE",
  siteName: site.name,
  url,
  title,
  description,
  images: [shareImage],
});
