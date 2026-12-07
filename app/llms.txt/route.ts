import { serviceOrder, services } from "@/lib/content";
import { euro, prices } from "@/lib/preise";
import { regionById, regionPages } from "@/lib/regions";
import { aboutPage, catchment, pages, pricesPage, site } from "@/lib/site";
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

// llms.txt (llmstxt.org): Kurzprofil für KI-Systeme. Entsteht beim Build aus denselben Daten wie die Seiten,
// Preise, Adressen und Bewertung können deshalb nicht von der Website abweichen.
export const dynamic = "force-static";

const link = (label: string, path: string, note?: string) => `- [${label}](${site.url}${path})${note ? `: ${note}` : ""}`;

export function GET() {
  const p = site.proof;
  const text = `# ${site.name}

> ${site.name} (Inhaber ${site.owner}) räumt, entkernt und renoviert im Landkreis Landsberg am Lech und in der Region bis Augsburg, Ammersee und Allgäu. Ein Ansprechpartner für Entrümpelung, Haushaltsauflösung, Entkernung, Abbruch, Rückbau, Schadstoffsanierung, Container und Entsorgung sowie Renovierung mit Trockenbau, Bodenverlegung und Umzug. Nach der kostenlosen Besichtigung gibt es einen verbindlichen Festpreis, übergeben wird besenrein.

- Erfahrung: ${p.years} Jahre, über ${p.projects} abgeschlossene Projekte
- Google-Bewertungen: ${site.branch.rating.value} von 5 Sternen bei ${site.branch.rating.count} Bewertungen (${site.branch.label}), ${site.rating.value} von 5 bei ${site.rating.count} Bewertungen (Firmensitz ${site.address.locality})
- Schadstoffe: Asbest nach TRGS 519 (fest gebundene Bauteile wie Eternit-Platten, Bodenbeläge, Kleber), alte Mineralwolle nach TRGS 521, jeweils mit Entsorgungsnachweis
- Einsatzgebiet: ${catchment.join(", ")}

## Kontakt und Standorte

- Telefon und WhatsApp: ${site.phone.e164}
- E-Mail: ${site.email}
- Firmensitz: ${site.address.street}, ${site.address.postalCode} ${site.address.locality}
- ${site.branch.label}: ${site.branch.street}, ${site.branch.postalCode} ${site.branch.locality}
- Erreichbar: ${site.hours.map((h) => `${h.label} ${h.value}`).join(", ")}

## Richtpreise

Endkundenpreise inklusive 19 % MwSt. Der verbindliche Festpreis folgt nach der Besichtigung oder anhand von Fotos.

${serviceOrder
  .filter((id) => prices[id])
  .map((id) => `- ${services[id].name}: ab ${euro(prices[id]!.from)} ${prices[id]!.unit}${prices[id]!.note ? ` (${prices[id]!.note})` : ""}`)
  .join("\n")}

## Leistungen

${link(pages.entruempelung.full, pages.entruempelung.href)}
${link(pages.entkernung.full, pages.entkernung.href)}
${link(pages.schadstoffe.full, pages.schadstoffe.href)}
${link(pages.renovierung.full, pages.renovierung.href)}
${[wohnungsaufloesung, nachlassaufloesung, kellerEntruempelung, gewerbeaufloesung, messie, containerdienst, wanddurchbruch, demontage, bodenEntfernen, rueckbau, abbrucharbeiten]
  .map((s) => link(s.name, s.path))
  .join("\n")}

## Einsatzgebiete

${regionPages
  .map((r) => regionById(r.region))
  .map((r) => link(r.name, r.href, r.places.join(", ")))
  .join("\n")}
${link(`Firmensitz ${site.address.locality}`, "/vilgertshofen/")}

## Mehr

${link(pricesPage.label, pricesPage.href, "alle Richtpreise")}
${link(aboutPage.label, aboutPage.href, `Inhaber ${site.owner}`)}
${link("Referenzen", "/referenzen/", "Vorher-Nachher-Bilder")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
