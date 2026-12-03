import type { RegionId } from "@/lib/regions";
import { pages } from "@/lib/site";

// Referenzen: Übersicht unter /referenzen/, je Hauptleistung eine Galerie unter /referenzen/<leistung>/.
//
// BILDER in public/images/referenzen/:
//   <leistung>-<name>.jpg          Nachher-Foto (z. B. entruempelung-garage.jpg)
//   <leistung>-<name>-vorher.jpg   Vorher-Foto, optional (dann vorher: true)
// Neues Projekt: Eintrag unten ergänzen und die Fotos mit passendem Namen ablegen.
// Foto ersetzen: Datei immer unter NEUEM Namen ablegen (und name anpassen), sonst zeigt der Bild-Cache weiter das alte Foto.

export const orte = {
  hofstetten: "Hofstetten",
  penzing: "Penzing",
  untermeitingen: "Untermeitingen",
  koenigsbrunn: "Königsbrunn",
  schondorf: "Schondorf am Ammersee",
  denklingen: "Denklingen",
  muenchenLaim: "München-Laim",
  tuerkheim: "Türkheim",
  hurlach: "Hurlach",
  windach: "Windach",
  germaringen: "Germaringen",
  igling: "Igling",
  diessen: "Dießen am Ammersee",
  erpfting: "Erpfting",
} as const;

export type OrtId = keyof typeof orte;

/** Einsatzgebiet je Ort, für „Projekte aus der Region“ auf den Regionsseiten. München-Laim gehört zu keinem. */
const ortRegion: Partial<Record<OrtId, RegionId>> = {
  hofstetten: "landsberg",
  penzing: "landsberg",
  hurlach: "landsberg",
  igling: "landsberg",
  erpfting: "landsberg",
  schondorf: "ammersee",
  windach: "ammersee",
  diessen: "ammersee",
  denklingen: "buchloe",
  koenigsbrunn: "augsburg",
  untermeitingen: "augsburg",
  tuerkheim: "allgaeu",
  germaringen: "allgaeu",
};

export const leistungen = [
  {
    slug: "entkernung",
    label: "Entkernung",
    title: "Entkernung & Rückbau",
    intro: "Vom Altbau bis zur Gewerbefläche: Innenausbau raus, Wände auf, Rohbau besenrein übergeben.",
    page: pages.entkernung.href,
  },
  {
    slug: "entruempelung",
    label: "Entrümpelung",
    title: "Entrümpelung & Haushaltsauflösung",
    intro: "Wohnungen, Häuser, Keller und Dachböden. Geräumt, sortenrein entsorgt und besenrein übergeben.",
    page: pages.entruempelung.href,
  },
  {
    slug: "renovierung",
    label: "Renovierung",
    title: "Renovierung & Innenausbau",
    intro: "Trockenbau, neue Böden und frische Wände: Räume, die nach der Entkernung wieder bewohnbar sind.",
    page: pages.renovierung.href,
  },
  {
    slug: "sanierung",
    label: "Sanierung",
    title: "Schadstoffsanierung",
    intro: "Asbest, alte Mineralwolle und PAK-Kleber, fachgerecht ausgebaut nach TRGS 519.",
    page: pages.schadstoffe.href,
  },
] as const;

export type LeistungSlug = (typeof leistungen)[number]["slug"];
export const leistungBySlug = (slug: string) => leistungen.find((l) => l.slug === slug);

/** Vorschaubild im Goldrahmen auf /referenzen/. Ohne Eintrag wird das Ergebnisbild des ersten Projekts gezeigt. */
export const titelbilder: Partial<Record<LeistungSlug, { src: string; alt: string }>> = {
  entkernung: { src: "/images/referenzen/titelbild-entkernung.jpg", alt: "Abgebrochene Mauer mit Schutt, Stemmhammer und Werkzeug" },
  sanierung: { src: "/images/referenzen/titelbild-sanierung-mineralwolle.jpg", alt: "Verschlossene Säcke mit alter Mineralwolle auf einem Dachboden" },
};

type Eintrag = {
  leistung: LeistungSlug;
  /** Dateiname ohne Leistung: referenzen/<leistung>-<name>.jpg */
  name: string;
  titel: string;
  umfang: string;
  /** nur angeben, wenn der Ort sicher bekannt ist; ohne Ort erscheint das Projekt nicht im Ortsfilter */
  ort?: OrtId;
  dauer?: string;
  /** gibt es ein Vorher-Foto <leistung>-<name>-vorher.jpg? */
  vorher?: boolean;
};

export type Referenz = Omit<Eintrag, "vorher"> & { id: string; ortName?: string; bild: string; vorher?: string };

// Echte Projekte. Die Dauer ist noch unbekannt und deshalb weggelassen, bitte ergänzen, sobald bekannt.
const eintraege: Eintrag[] = [
  { leistung: "entruempelung", name: "wohnzimmer", ort: "hofstetten", vorher: true, titel: "Wohnzimmer geräumt", umfang: "Möbel und Hausrat entfernt, Raum besenrein übergeben" },
  { leistung: "entruempelung", name: "arbeitszimmer", ort: "penzing", vorher: true, titel: "Arbeitszimmer geräumt", umfang: "Schrank, Regale und Bücher abgebaut und entsorgt" },
  { leistung: "entruempelung", name: "dachboden", ort: "untermeitingen", vorher: true, titel: "Dachboden entrümpelt", umfang: "Gerümpel vom Dachboden geholt, Boden besenrein" },
  { leistung: "entruempelung", name: "garage", ort: "koenigsbrunn", vorher: true, titel: "Garage entrümpelt", umfang: "Kartons, Möbel und Altmaterial aus der Garage entsorgt" },
  { leistung: "entruempelung", name: "kellerabteil", ort: "schondorf", vorher: true, titel: "Kellerabteil geräumt", umfang: "Kartons und Gerümpel aus dem Kellerverschlag entsorgt" },
  { leistung: "entruempelung", name: "kellerraum", ort: "denklingen", vorher: true, titel: "Kellerraum geräumt", umfang: "Hausrat aussortiert und entsorgt, Raum besenrein" },
  { leistung: "entruempelung", name: "gewerbehalle", ort: "muenchenLaim", vorher: true, titel: "Gewerbefläche geräumt", umfang: "Einrichtung und Restbestände aus einer Halle entfernt" },

  { leistung: "entkernung", name: "decke", ort: "tuerkheim", vorher: true, titel: "Alte Decke zurückgebaut", umfang: "Putz und Schilfrohrmatten von der Holzbalkendecke entfernt" },
  { leistung: "entkernung", name: "abstuetzung", ort: "hurlach", vorher: true, titel: "Wand mit Abstützung entfernt", umfang: "Decke mit Baustützen abgefangen, dann die Wand zurückgebaut" },
  { leistung: "entkernung", name: "carport", ort: "windach", vorher: true, titel: "Carport abgebrochen", umfang: "Holz-Carport abgebaut und entsorgt" },

  { leistung: "renovierung", name: "wohnraum-decke", ort: "germaringen", titel: "Wohnraum renoviert", umfang: "Abgehängte Decke mit eingelassenen Spots und Wandleuchten" },
  { leistung: "renovierung", name: "fliesen", ort: "igling", titel: "Raum mit neuen Fliesen", umfang: "Neue Wandfliesen, frisch gestrichene Wände" },

  { leistung: "sanierung", name: "asbestdach", ort: "diessen", vorher: true, titel: "Wellplatten vom Dach entfernt", umfang: "Alte Faserzement-Wellplatten abgebaut, Dachstuhl freigelegt" },
  { leistung: "sanierung", name: "dachdaemmung", ort: "erpfting", vorher: true, titel: "Alte Dachdämmung ausgebaut", umfang: "Dämmung und Verkleidung im Dachgeschoss entfernt" },
];

export const referenzen: Referenz[] = eintraege.map(({ vorher, ...e }) => {
  const id = `${e.leistung}-${e.name}`;
  return {
    ...e,
    id,
    ortName: e.ort && orte[e.ort],
    bild: `/images/referenzen/${id}.jpg`,
    vorher: vorher ? `/images/referenzen/${id}-vorher.jpg` : undefined,
  };
});

export const referenzenFuer = (slug: LeistungSlug) => referenzen.filter((r) => r.leistung === slug);
export const referenzenInRegion = (id: RegionId) => referenzen.filter((r) => r.ort && ortRegion[r.ort] === id);
