import type { ServiceId } from "./content";
import { pages } from "./site";
import { containerdienst } from "./spezialseiten";

/** Unterseite je Leistung, für Regionsseiten und Preistabelle */
export const detailPage: Partial<Record<ServiceId, string>> = {
  entruempelung: pages.entruempelung.href,
  haushaltsaufloesung: pages.entruempelung.href,
  entkernung: pages.entkernung.href,
  abbruch: pages.entkernung.href,
  rueckbau: pages.entkernung.href,
  schadstoffsanierung: pages.schadstoffe.href,
  renovierung: pages.renovierung.href,
  trockenbau: `${pages.renovierung.href}#trockenbau`,
  bodenverlegung: `${pages.renovierung.href}#bodenverlegung`,
  umzug: `${pages.renovierung.href}#umzuege`,
  "Container & Entsorgung": containerdienst.path,
};

/** Spezialseiten je Leistung. Jede Seite steht genau einmal, damit Startseite, Regionen und Preise sie alle verlinken. */
export const specialPages: Partial<Record<ServiceId, { href: string; label: string }[]>> = {
  entruempelung: [
    { href: "/keller-dachboden-garage-entruempeln/", label: "Keller, Dachboden & Garage" },
    { href: "/gewerbeaufloesung/", label: "Gewerbeauflösung" },
    { href: "/messie-wohnung-entruempeln/", label: "Messie-Wohnung räumen" },
  ],
  haushaltsaufloesung: [
    { href: "/wohnungsaufloesung/", label: "Wohnungsauflösung" },
    { href: "/nachlassaufloesung/", label: "Nachlassauflösung" },
  ],
  entkernung: [
    { href: "/fliesen-boden-entfernen/", label: "Fliesen & Boden entfernen" },
    { href: "/demontage-einbauten/", label: "Demontage von Einbauten" },
  ],
  abbruch: [
    { href: "/wanddurchbruch/", label: "Wanddurchbruch & Stahlträger" },
    { href: "/kleinere-abbrucharbeiten/", label: "Gartenhaus & Schuppen abreißen" },
  ],
  rueckbau: [{ href: "/rueckbau-innenausbau/", label: "Rückbau von Innenausbau" }],
};
