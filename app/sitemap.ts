import type { MetadataRoute } from "next";

import { leistungen } from "@/lib/referenzen";
import { regionById, regionPages } from "@/lib/regions";
import { aboutPage, pages, pricesPage, site } from "@/lib/site";
import {
  abbrucharbeiten,
  bodenEntfernen,
  containerdienst,
  demontage,
  gewerbeaufloesung,
  kellerEntruempelung,
  messie,
  nachlassaufloesung,
  rueckbau,
  wanddurchbruch,
  wohnungsaufloesung,
} from "@/lib/spezialseiten";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/vilgertshofen/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}${pages.entruempelung.href}`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}${pages.entkernung.href}`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}${pages.renovierung.href}`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}${pages.schadstoffe.href}`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}${pricesPage.href}`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}${aboutPage.href}`, changeFrequency: "yearly", priority: 0.6 },
    ...[gewerbeaufloesung, messie, wohnungsaufloesung, nachlassaufloesung, kellerEntruempelung, containerdienst, wanddurchbruch, demontage, bodenEntfernen, rueckbau, abbrucharbeiten].map((p) => ({
      url: `${site.url}${p.path}`,
     
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...["", ...leistungen.map((l) => `${l.slug}/`)].map((s) => ({
      url: `${site.url}/referenzen/${s}`,
     
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...regionPages.map((p) => ({
      url: `${site.url}${regionById(p.region).href}`,
     
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
