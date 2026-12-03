import type { StaticImageData } from "next/image";

import { files } from "./image-files";

export type Photo = {
  alt: string;
  /** Kurzer Bildtitel; bei Fremdbildern aus Gewerken mit "Symbolbild" gekennzeichnet. */
  caption: string;
  credit: { title: string; author: string; license: string; licenseUrl: string; source: string };
};

// Fotos aus Wikimedia Commons (freie Lizenzen). Die meisten Dateien sind inzwischen durch eigene Fotos ersetzt,
// deren Bildtexte stehen unten in ownTexts. Im Footer stehen nur noch die echten Wikimedia-Fotos (siehe SiteFooter).
// Sie zeigen die Region bzw. Arbeiten anderer, nicht Projekte von J&L Bauprojekte. Wird ein Foto nirgends mehr genutzt, hier löschen.
export const photos = {
  landsbergLechwehr: {
    alt: "Das Lechwehr in Landsberg am Lech, dahinter die Altstadt mit dem Turm der Stadtpfarrkirche",
    caption: "Lechwehr, Landsberg am Lech",
    credit: { title: "Landsberg am Lech Lechwehr", author: "PeterWeisenbach", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/w/index.php?curid=87623793" },
  },
  landsbergLuftbild: {
    alt: "Luftbild der Altstadt von Landsberg am Lech mit roten Dächern",
    caption: "Landsberg am Lech aus der Luft",
    credit: { title: "Segelflug Geratshofen - Landsberg, LL Altstadt v W", author: "Flodur63", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: "https://commons.wikimedia.org/w/index.php?curid=21630269" },
  },
  landsbergLechUfer: {
    alt: "Türkisfarbener Lech vor der Landsberger Altstadt mit Wehr und Häuserzeile",
    caption: "Lech und Altstadt, Landsberg am Lech",
    credit: { title: "Landsberg Lech 4", author: "Zairon", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Landsberg_Lech_4.JPG" },
  },
  landsbergBayertor: {
    alt: "Das Bayertor in Landsberg am Lech, ein spätgotisches Stadttor mit hohem Turm",
    caption: "Bayertor, Landsberg am Lech",
    credit: { title: "Bayertor Landsberg am Lech 01", author: "H.Helmlechner", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Bayertor_Landsberg_am_Lech_01.jpg" },
  },
  uttingAmmersee: {
    alt: "Dächer von Utting am Ammersee mit Kirchturm in der Abendsonne",
    caption: "Utting am Ammersee",
    credit: { title: "Utting ammersee daecher", author: "DigiAndi", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: "https://commons.wikimedia.org/w/index.php?curid=4213969" },
  },
  buchloeLuftbild: {
    alt: "Luftbild von Buchloe mit Wohngebieten, Bahnlinie und Wasserturm",
    caption: "Buchloe aus der Luft",
    credit: { title: "Buchloe Luftaufnahme (12)", author: "Ordercrazy", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/w/index.php?curid=74929186" },
  },
  sperrmuell: {
    alt: "Ausgeräumte Möbel und Sperrmüll vor einer Backsteinmauer",
    caption: "Symbolbild: Sperrmüll zur Abholung",
    credit: { title: "Sperrmüll zur Abholung bereitgestellt", author: "3268zauber", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: "https://commons.wikimedia.org/w/index.php?curid=7026070" },
  },
  entkernung: {
    alt: "Entkernter Innenraum mit freigelegten Stützen, ein Arbeiter bindet Staub mit Wasser",
    caption: "Symbolbild: Entkernung eines Gebäudes",
    credit: { title: "Basel Exhibition demolition-20120505-RM-130742", author: "Ermell", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Basel_Exhibition_demolition-20120505-RM-130742.jpg" },
  },
  abbruch: {
    alt: "Abbruchstelle mit Schuttbergen hinter einem Bauzaun",
    caption: "Symbolbild: Abbrucharbeiten",
    credit: { title: "Abbrucharbeiten Hotel Heinrich Heine", author: "Olaf Meister", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/w/index.php?curid=51292295" },
  },
  sanierungFachwerk: {
    alt: "Fachwerkhaus mit freigelegtem Gebälk während der Sanierung",
    caption: "Symbolbild: Sanierung eines Fachwerkhauses",
    credit: { title: "Gnoien Fachwerkhaus Sanierung 2009-08-20 091", author: "Niteshift", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: "https://commons.wikimedia.org/w/index.php?curid=7630794" },
  },
  trockenbau: {
    alt: "Gipskartonplatten auf Arbeitsböcken vor einer gedämmten Ständerwand",
    caption: "Symbolbild: Trockenbau",
    credit: { title: "Gipsskivor", author: "Jorchr", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Gipsskivor.jpg" },
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;


/** Querformat-Fotos vollständig zeigen (eigenes Seitenverhältnis), Hochformat bleibt beim Rahmen der Seite (z. B. 4:3).
 *  So werden Vorher/Nachher-Bilder nicht an den Seiten abgeschnitten. */
export const keepRatio = (src: StaticImageData) => (src.width >= src.height ? { aspectRatio: `${src.width} / ${src.height}` } : undefined);

/** Ordnername einer Seite unter public/images/, abgeleitet aus ihrem Pfad ("/containerdienst/" → "containerdienst"). */
export const folderOf = (path: string) => path.replace(/^\/|\/$/g, "");

type Text = { alt: string; caption: string };

// Eigene Fotos, die eine Wikimedia-Datei gleichen Namens ersetzt haben: Bildtext pro Seite.
// Ersetzt du ein Foto, hier alt (was zu sehen ist) und caption (Bildtext) anpassen.
const ownTexts: Record<string, Partial<Record<PhotoKey, Text>>> = {
  "entkernung-abbruch-rueckbau": { entkernung: { alt: "Entkernter Raum: Putz bis aufs Mauerwerk entfernt, Boden freigelegt", caption: "Raum bis aufs Mauerwerk entkernt" } },
  "entruempelung-haushaltsaufloesung": { sperrmuell: { alt: "Zimmer vor und nach der Entrümpelung: erst mit Schrank, Bett und Hausrat, danach leer", caption: "Vorher und nachher: Zimmer geräumt" } },
  renovierung: { trockenbau: { alt: "Raum während der Renovierung: neuer Durchgang zum Nebenraum, Laibungen frisch verputzt", caption: "Neuer Durchgang während der Renovierung" } },
  containerdienst: { abbruch: { alt: "Zwei lange Abrollcontainer am Straßenrand", caption: "Abrollcontainer am Straßenrand" } },
  wohnungsaufloesung: { sperrmuell: { alt: "Anhänger, beladen mit Hausrat, Kartons und Säcken aus einer Wohnungsauflösung", caption: "Hausrat wird abtransportiert" } },
  nachlassaufloesung: { sperrmuell: { alt: "Zimmer vor und nach der Räumung: erst mit Schrank, Bett und Hausrat, danach leer", caption: "Vorher und nachher: Zimmer geräumt" } },
  gewerbeaufloesung: { entkernung: { alt: "Gewerbehalle vor und nach der Räumung", caption: "Vorher und nachher: Gewerbefläche geräumt" } },
  "messie-wohnung-entruempeln": { sperrmuell: { alt: "KI-generiertes Bild: Zwei Personen in Schutzanzug und Atemschutz räumen eine vermüllte Wohnung, eine saugt den Boden, die andere füllt einen Müllsack", caption: "KI-generiertes Symbolbild: Räumung mit Schutzausrüstung" } },
  "keller-dachboden-garage-entruempeln": { sperrmuell: { alt: "Dachboden vor und nach der Entrümpelung", caption: "Vorher und nachher: Dachboden entrümpelt" } },
  wanddurchbruch: { entkernung: { alt: "Mitarbeiter bricht eine Kellerwand ab, die Decke ist mit Baustützen abgefangen", caption: "Wanddurchbruch im Keller mit Abstützung" } },
  "demontage-einbauten": { entkernung: { alt: "Bad während der Demontage: Fliesen abgeschlagen, Wanne und Einbauten werden entfernt", caption: "Bad während der Demontage" } },
  "fliesen-boden-entfernen": { entkernung: { alt: "Abgeschlagener Fliesenboden mit Schutt und Eimern", caption: "Fliesenboden entfernt" } },
  "rueckbau-innenausbau": { trockenbau: { alt: "Raum nach dem Rückbau: Wand entfernt, großer Durchgang zum Nebenraum, Werkzeug auf dem Boden", caption: "Wand zurückgebaut, Räume verbunden" } },
  "kleinere-abbrucharbeiten": { abbruch: { alt: "Mitarbeiter mit Gehörschutz bricht mit dem Stemmhammer eine Wand neben dem Fenster auf", caption: "Mauerwerk wird aufgestemmt" } },
  "einsatzgebiet/landsberg-am-lech": {
    landsbergLuftbild: { alt: "Abbruch eines Dachs: Der Dachstuhl ist teilweise abgetragen, die Mauerkrone liegt frei", caption: "Dachabbruch" },
    landsbergLechUfer: { alt: "Zwei Mitarbeiter tragen einen Dachbalken vom Dach eines Hauses ab", caption: "Rückbau des Dachstuhls" },
  },
  "einsatzgebiet/ammersee-westufer": {
    uttingAmmersee: { alt: "Entkernter Raum mit Baustützen und freigelegtem Boden", caption: "Entkernung mit Abstützung" },
    sanierungFachwerk: { alt: "Zwei Mitarbeiter tragen einen Dachbalken vom Dach eines Hauses ab", caption: "Rückbau des Dachstuhls" },
  },
  "einsatzgebiet/buchloe-fuchstal": {
    buchloeLuftbild: { alt: "Blick von oben auf einen teilweise abgedeckten Dachstuhl", caption: "Dachstuhl während des Rückbaus" },
    abbruch: { alt: "Entkerntes Haus: Zwischendecke geöffnet, Wände bis auf das Mauerwerk zurückgebaut", caption: "Entkernung über zwei Etagen" },
  },
  "einsatzgebiet/augsburg": {
    sperrmuell: { alt: "Entkerntes Haus mit geöffneter Decke und Baustützen", caption: "Entkernung mit geöffneter Decke" },
    trockenbau: { alt: "Teilweise abgebrochene Wand mit Abstützung, davor Schutt und Werkzeug", caption: "Wand wird zurückgebaut" },
  },
  "einsatzgebiet/schongau": {
    sanierungFachwerk: { alt: "Mitarbeiter bricht eine Kellerwand ab, die Decke ist mit Baustützen abgefangen", caption: "Wanddurchbruch im Keller mit Abstützung" },
    abbruch: { alt: "Mitarbeiter schaufelt Schutt durch eine Fensteröffnung nach draußen", caption: "Schutt wird abtransportiert" },
  },
  "einsatzgebiet/allgaeu": {
    entkernung: { alt: "Raum mit abgebrochenen Ziegelwänden, der Schutt liegt auf dem Boden", caption: "Ziegelwände abgebrochen" },
    sperrmuell: { alt: "Dachzimmer mit ausgebauter Dämmung und Alufolie", caption: "Alte Dämmung ausgebaut" },
  },
};

/** Bild samt Bildtext für eine Seite: Datei liegt in public/images/<folder>/. */
export function photo(folder: string, key: PhotoKey): Photo & { src: StaticImageData } {
  const src = files[folder]?.[key];
  if (!src) throw new Error(`Kein Bild "${key}" im Ordner public/images/${folder}/ (lib/image-files.ts)`);
  return { ...photos[key], ...ownTexts[folder]?.[key], src };
}
