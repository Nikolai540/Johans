import type { ServiceId } from "./content";
import type { PhotoKey } from "./images";
import { pages, whoWeAre } from "./site";
import { ab } from "./preise";

/** Maße in cm sind Richtwerte und dienen nur der maßstäblichen Zeichnung */
export type ContainerSize = {
  volume: string;
  kind: "Absetzcontainer" | "Abrollcontainer";
  use: string;
  length: number;
  /** Bodenlänge, nur beim Absetzcontainer mit schrägen Stirnseiten */
  base?: number;
  height: number;
};

export type SubPage = {
  path: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  hero: PhotoKey;
  preselect: ServiceId[];
  /** id: Sprungmarke für Links auf einzelne Leistungen, points: Stichpunkte unter dem Text */
  services: { h2: string; intro: string; items: { h3: string; text: string; id?: string; points?: string[]; link?: { href: string; label: string } }[] };
  /** Containergrößen als Grafik, zwischen Leistungen und Anlässen */
  sizes?: { h2: string; intro: string; items: ContainerSize[] };
  occasions: { h2: string; items: { h3: string; text: string }[] };
  checklist: { h2: string; intro: string; items: string[] };
  steps: { h2: string; items: { title: string; text: string }[] };
  /** Für wen wir arbeiten: Kundengruppen mit ihren Anforderungen, nach dem Ablauf */
  audiences?: { h2: string; intro: string; items: { h3: string; text: string; link?: { href: string; label: string } }[] };
  benefits: { h2: string; items: { title: string; text: string }[] };
  local: { h2: string; paragraphs: string[] };
  faqs: { q: string; a: string }[];
  /** Spezialseiten zu diesem Bereich, verlinkt im Abschnitt "Lokal" */
  related?: { href: string; label: string }[];
  /** Referenz-Galerie zur Leistung: „Referenzen“ im Lokal-Text wird dorthin verlinkt */
  referenzen?: string;
};

export const entkernung: SubPage = {
  path: pages.entkernung.href,
  referenzen: "/referenzen/entkernung/",
  name: pages.entkernung.full,
  title: "Entkernung, Abbruch & Rückbau in Landsberg | J&L Bauprojekte",
  description:
    "Entkernung bis auf den Rohbau, Abbruch und Rückbau in Landsberg am Lech, Kaufering, Buchloe und Augsburg. Sortenrein entsorgt, besenrein, Festpreis.",
  h1: "Entkernung, Abbruch & Rückbau in Landsberg am Lech",
  intro:
    "Bevor saniert wird, muss das Alte raus. Wir entkernen Wohnungen und Häuser, bauen Bauteile kontrolliert zurück und übernehmen kleinere Abbrucharbeiten. Den Schutt trennen und entsorgen wir selbst, übergeben wird besenrein.",
  hero: "entkernung",
  preselect: ["entkernung"],
  related: [
    { href: "/demontage-einbauten/", label: "Demontage von Einbauten" },
    { href: "/fliesen-boden-entfernen/", label: "Fliesen & Boden entfernen" },
    { href: "/rueckbau-innenausbau/", label: "Rückbau von Innenausbau" },
    { href: "/wanddurchbruch/", label: "Wanddurchbruch & Stahlträger" },
    { href: "/kleinere-abbrucharbeiten/", label: "Kleinere Abbrucharbeiten" },
  ],
  services: {
    h2: "Unsere Leistungen rund um Entkernung und Rückbau",
    intro:
      "Kernsanierung im Altbau, neues Bad oder Umbau vor dem Einzug: Wir holen raus, was weg muss, und hinterlassen die Räume so, dass die nächsten Handwerker sofort anfangen können.",
    items: [
      {
        h3: "Entkernung von Wohnungen und Häusern",
        text: "Bodenbeläge, Fliesen, Verkleidungen an Wand und Decke, Küche, Bad und nichttragende Bauteile kommen raus, bis der Rohbau frei liegt. Damit kann die Kernsanierung in Landsberg am Lech direkt starten.",
      },
      {
        h3: "Demontage von Einbauten",
        text: "Heizkörper, Türen und Zargen, Einbauschränke, Küchenzeilen und Möbel bauen wir ab und fahren sie weg. Was Sie wiederverwenden wollen, bauen wir vorsichtig aus.",
        link: { href: "/demontage-einbauten/", label: "Alles zur Demontage von Einbauten" },
      },
      {
        h3: "Fliesen- und Bodenabbruch",
        text: "Fliesen, Estrich, Laminat, Parkett, Teppich und PVC, samt Kleber- und Spachtelresten. Wie tief wir gehen, hängt davon ab, was neu darauf kommt.",
        link: { href: "/fliesen-boden-entfernen/", label: "Alles zu Fliesen & Boden entfernen" },
      },
      {
        h3: "Rückbau von Bauteilen und Innenausbau",
        text: "Wir bauen einzelne Bauteile oder den ganzen Innenausbau zurück, zum Beispiel vor Umbau, Mieterwechsel oder bevor Elektriker, Installateur und Trockenbauer kommen. Schritt für Schritt, ohne den Bestand zu beschädigen.",
        link: { href: "/rueckbau-innenausbau/", label: "Alles zum Rückbau von Innenausbau" },
      },
      {
        h3: "Wanddurchbrüche und tragende Wände",
        text: "Für neue Türen und Durchgänge brechen wir Wände durch. Tragende Wände öffnen wir nur mit einem Statiker, der die Abfangung festlegt, etwa mit einem Stahlträger.",
        link: { href: "/wanddurchbruch/", label: "Alles zum Wanddurchbruch" },
      },
      {
        h3: "Kleinere Abbrucharbeiten",
        text: "Gartenhäuser, Schuppen, kleine Nebengebäude und einzelne Wände brechen wir ab und entsorgen den Bauschutt. Ganze Wohnhäuser brechen wir nicht ab.",
        link: { href: "/kleinere-abbrucharbeiten/", label: "Alles zu kleineren Abbrucharbeiten" },
      },
      {
        h3: "Entsorgung aus einer Hand",
        text: "Wir stellen den Container, trennen Bauschutt, Holz, Metall, Gips und Restmüll und entsorgen alles fachgerecht. Sie haben damit keine Arbeit und bekommen die Räume besenrein zurück.",
        link: { href: "/containerdienst/", label: "Alles zu Container & Entsorgung" },
      },
      {
        id: "schadstoffsanierung",
        h3: "Asbest und alte Mineralwolle",
        text: "Asbest bauen wir mit Sachkunde nach TRGS 519 aus und zeigen die Arbeiten vorher bei der Behörde an. Für alte Mineralwolle gilt die TRGS 521 mit eigenen Schutzmaßnahmen, je nachdem, wie viel Staub entsteht. Verdächtige Baustoffe sprechen wir schon bei der Besichtigung an.",
        link: { href: pages.schadstoffe.href, label: "Alles zur Schadstoffsanierung" },
      },
    ],
  },
  occasions: {
    h2: "Wann eine Entkernung sinnvoll ist",
    items: [
      { h3: "Kernsanierung im Altbau", text: "Vor der energetischen oder vollständigen Sanierung wird das Gebäude bis auf den Rohbau freigelegt." },
      { h3: "Bad- und Küchensanierung", text: "Fliesen, Sanitärobjekte und Küchenzeile raus, damit Installateur und Fliesenleger direkt loslegen können." },
      { h3: "Mieterwechsel und Renovierung", text: "Alte Böden, Verkleidungen und Einbauten entfernen, damit die Wohnung schnell wieder vermietet werden kann." },
      { h3: "Umbau und neue Raumaufteilung", text: "Wände versetzen, Durchbrüche schaffen, Räume zusammenlegen. Wo nötig mit Statiker." },
      { h3: "Nach dem Kauf einer Bestandsimmobilie", text: "Bevor Sie einziehen, machen wir Platz für Ihre eigenen Pläne, im Einfamilienhaus wie in der Eigentumswohnung." },
      { h3: "Vorbereitung für Handwerker", text: "Wir machen den Weg frei für Elektro, Sanitär, Heizung und Trockenbau, damit niemand warten muss." },
    ],
  },
  checklist: {
    h2: "Was bei einer Entkernung entfernt wird",
    intro: "Der Umfang richtet sich nach Ihrem Vorhaben. Typischerweise bauen wir aus:",
    items: [
      "Fliesen an Wand und Boden",
      "Estrich und Trittschalldämmung",
      "Parkett, Laminat, Teppich und PVC",
      "Tapeten, Putz und Verkleidungen",
      "Abgehängte Decken und Trockenbauwände",
      "Türen und Zargen",
      "Küchen und Einbauschränke",
      "Waschbecken, WC, Dusche und Badewanne",
      "Heizkörper",
      "Nichttragende Innenwände",
    ],
  },
  steps: {
    h2: "So läuft Ihre Entkernung ab",
    items: [
      { title: "Anfrage", text: "Beschreiben Sie kurz Etage, Baujahr und was nach der Entkernung kommen soll. Ein Grundriss oder ein paar Fotos helfen." },
      { title: "Besichtigung vor Ort", text: "Vor Ort prüfen wir Wandaufbau, Bodenschichten und Leitungen und schauen, wo der Container stehen kann." },
      { title: "Angebot mit Festpreis", text: "Im Angebot steht, was alles rauskommt, mit Festpreis und Zeitraum. So weiß Ihr Bauleiter, wann die nächsten Handwerker anfangen können." },
      { title: "Ausführung und Übergabe", text: "Wir arbeiten uns Schicht für Schicht zum Rohbau vor, trennen Holz, Metall, Gips und Bauschutt direkt auf der Baustelle und übergeben besenrein." },
    ],
  },
  audiences: {
    h2: "Entkernung für Privatpersonen, Unternehmen und Kommunen",
    intro: "Ob Einfamilienhaus, Ladenfläche oder öffentliches Gebäude: Wir entkernen für private Eigentümer genauso wie für Firmen und die öffentliche Hand.",
    items: [
      {
        h3: "Privatpersonen und Eigentümer",
        text: "Altbau gekauft oder geerbt, Kernsanierung geplant: Wir bauen zurück, was raus muss, und übergeben den Rohbau besenrein an Ihre Handwerker.",
      },
      {
        h3: "Unternehmen und Gewerbe",
        text: "Büro, Laden oder Halle vor dem Umbau oder der Neuvermietung: Wir entfernen Einbauten, Trockenbau und Böden und stimmen die Arbeiten mit dem laufenden Betrieb ab.",
      },
      {
        h3: "Städte, Gemeinden, Stadtbauämter und Landratsämter",
        text: "Entkernung und Rückbau kommunaler Gebäude, zum Beispiel vor einer Sanierung oder Umnutzung. Sie bekommen ein schriftliches Angebot und die Entsorgungsnachweise für Ihre Unterlagen.",
      },
    ],
  },
  benefits: {
    h2: "Warum Bauherren uns die Entkernung geben",
    items: [
      { title: "Ein Ansprechpartner bis zum Rohbau", text: "Sie müssen Abbruch, Container und Entsorgung nicht bei verschiedenen Firmen beauftragen und aufeinander abstimmen." },
      { title: "Planbar für die Folgegewerke", text: "Wir sagen vorher, wann der Rohbau frei ist. Elektriker und Installateur können ihren Start darauf legen." },
      { title: "Sortenrein getrennt", text: "Bauschutt, Holz und Metall trennen wir schon auf der Baustelle. Gemischter Bauabfall wäre in der Entsorgung teurer." },
    ],
  },
  local: {
    h2: "Entkernung und Rückbau in Landsberg und Umgebung",
    paragraphs: [
      "Zuletzt haben wir in Türkheim eine alte Holzbalkendecke freigelegt, in Hurlach eine Wand unter Baustützen entfernt und in Windach einen Carport abgebrochen. Fotos davon finden Sie bei den Referenzen.",
      "Altbau in der Landsberger Innenstadt, Reihenhaus in Kaufering oder Gewerbeobjekt in Augsburg: Wir übernehmen Entkernung, Rückbau, Wanddurchbrüche, kleinere Abbrucharbeiten und die Asbestsanierung nach TRGS 519.",
    ],
  },
  faqs: [
    {
      q: "Wer übernimmt Entkernungen in Landsberg am Lech und Umgebung?",
      a: `${whoWeAre} Wir entkernen Wohnungen und Häuser bis auf den Rohbau, bauen Bauteile zurück und übernehmen kleinere Abbrucharbeiten, in Landsberg am Lech, Kaufering, Buchloe, Augsburg und im Allgäu. Container und Entsorgung organisieren wir mit, übergeben wird besenrein. Nach der kostenlosen Besichtigung bekommen Sie einen Festpreis, als Richtwert ${ab("entkernung")}.`,
    },
    {
      q: "Was gehört zu einer Entkernung?",
      a: "Bei einer Entkernung entfernen wir Böden, Fliesen, Decken, Trockenbau, Türen, Sanitäranlagen und weitere Innenausbauten. Übrig bleibt der Rohbau, auf dem die Sanierung aufbauen kann.",
    },
    {
      q: "Was ist der Unterschied zwischen Entkernung und Rückbau?",
      a: "Die Entkernung befreit ein Gebäude weitgehend vom gesamten Innenausbau. Rückbau kann auch nur einzelne Bauteile umfassen, zum Beispiel eine Wand, eine Treppe oder einen Kamin.",
    },
    {
      q: "Können Sie auch tragende Wände entfernen?",
      a: "Ja, wenn ein Statiker die Abfangung geplant hat. Erst stehen Stützen und Träger, dann kommt die Wand raus. Mehr dazu auf unserer Seite zum Wanddurchbruch.",
    },
    {
      q: "Übernehmen Sie auch den Abriss eines ganzen Hauses?",
      a: "Nein. Bei der Entkernung bleibt der Rohbau stehen. Gartenhäuser oder Schuppen brechen wir ab, für den Abriss ganzer Häuser sind wir nicht die richtige Firma.",
    },
    {
      q: "Was kostet eine Entkernung?",
      a: `Als Richtwert: ${ab("entkernung")} bis auf den Rohbau, Entsorgung inklusive. Den größten Unterschied machen die Schichten: Fliesen auf Estrich auf Dämmung sind viel mehr Arbeit und Schutt als ein Teppich auf Dielen. Dazu kommen Fläche, Stockwerk und der Weg zum Container. Nach der Besichtigung steht der Preis fest.`,
    },
    {
      q: "Wer kümmert sich um Container und Entsorgung?",
      a: "Wir. Bauschutt, Holz, Metall und Gips trennen wir schon beim Ausbau. Container, Abholung und Entsorgung sind im Auftrag enthalten.",
    },
    {
      q: "Was passiert, wenn bei der Entkernung Asbest auftaucht?",
      a: "Bei Häusern, die vor 1993 gebaut oder modernisiert wurden, gehen wir bei der Besichtigung die typischen Stellen durch: Bodenplatten, Kleber, Fensterbänke, Eternit an Fassade und Dach. Bestätigt sich der Verdacht, bauen wir den Asbest mit Sachkunde nach TRGS 519 aus, bevor die übrige Entkernung weitergeht.",
    },
  ],
};

export const entruempelung: SubPage = {
  path: pages.entruempelung.href,
  referenzen: "/referenzen/entruempelung/",
  name: pages.entruempelung.full,
  title: "Entrümpelung, Haushaltsauflösung Landsberg | J&L Bauprojekte",
  description:
    "Entrümpelung und Haushaltsauflösung in Landsberg am Lech, Kaufering, Buchloe, Augsburg und am Ammersee. Besenreine Übergabe, Festpreis.",
  h1: "Entrümpelung & Haushaltsauflösung in Landsberg am Lech",
  intro:
    "Wir räumen Wohnungen, Häuser, Keller, Dachböden und Garagen. Diskret, pünktlich und zum Festpreis, der vorher feststeht. Container, Abtransport und Entsorgung machen wir selbst.",
  hero: "sperrmuell",
  preselect: ["entruempelung", "haushaltsaufloesung"],
  related: [
    { href: "/wohnungsaufloesung/", label: "Wohnungsauflösung" },
    { href: "/nachlassaufloesung/", label: "Nachlassauflösung" },
    { href: "/keller-dachboden-garage-entruempeln/", label: "Keller, Dachboden & Garage" },
    { href: "/gewerbeaufloesung/", label: "Gewerbeauflösung" },
    { href: "/messie-wohnung-entruempeln/", label: "Messie-Wohnung räumen" },
    { href: "/containerdienst/", label: "Container & Entsorgung" },
  ],
  services: {
    h2: "Wenn ein Haushalt aufgelöst werden muss",
    intro:
      "Eine Haushaltsauflösung kommt selten geplant. Wir übernehmen die Arbeit vom ersten Gespräch bis zur besenreinen Übergabe, in Landsberg am Lech und Umgebung. Auf Wunsch renovieren wir danach, verlegen neue Böden oder helfen beim Umzug.",
    items: [
      {
        h3: "Wohnungsauflösung",
        text: "Wir räumen Miet- und Eigentumswohnungen komplett, zum Beispiel vor der Übergabe an den Vermieter. Die Wohnung ist danach leer und besenrein.",
        link: { href: "/wohnungsaufloesung/", label: "Alles zur Wohnungsauflösung" },
      },
      {
        h3: "Haushaltsauflösung",
        text: "Möbel, Küche, Elektrogeräte, Hausrat, Keller und Dachboden: Wir lösen den ganzen Haushalt auf. Sie haben dabei einen festen Ansprechpartner.",
      },
      {
        h3: "Nachlassauflösung nach einem Todesfall",
        text: "Für Erben und Angehörige räumen wir den Nachlass in Ruhe und mit Rücksicht. Erinnerungsstücke und Unterlagen sortieren wir vorher mit Ihnen aus.",
        link: { href: "/nachlassaufloesung/", label: "Alles zur Nachlassauflösung" },
      },
      {
        h3: "Entrümpelung von Messie-Wohnungen",
        text: "Auch stark vermüllte Wohnungen räumen wir, ohne dass die Nachbarschaft viel mitbekommt. Danach ist alles sortiert, entsorgt und besenrein.",
        link: { href: "/messie-wohnung-entruempeln/", label: "Alles zur Messie-Wohnung" },
      },
      {
        h3: "Keller-, Dachboden- und Garagenentrümpelung",
        text: "Kleine Aufträge nehmen wir gern: einzelne Keller, Dachböden, Garagen, Abstellräume, Gartenhäuser und Schuppen.",
        link: { href: "/keller-dachboden-garage-entruempeln/", label: "Alles zu Keller, Dachboden & Garage" },
      },
      {
        h3: "Gewerbe- und Objekträumung",
        text: "Büros, Lager und Gewerbeflächen räumen wir zum vereinbarten Termin, damit Übergabe oder Umbau pünktlich starten.",
        link: { href: "/gewerbeaufloesung/", label: "Alles zur Gewerbeauflösung" },
      },
    ],
  },
  occasions: {
    h2: "Wann Sie uns rufen",
    items: [
      { h3: "Nach dem Umzug ins Pflegeheim", text: "Wenn Eltern oder Angehörige in ein Heim ziehen, räumen wir die bisherige Wohnung vollständig." },
      { h3: "Im Erbfall", text: "Wir übernehmen die Nachlassauflösung, auch wenn Sie weiter weg wohnen. Abgestimmt wird per Telefon oder WhatsApp." },
      { h3: "Vor Verkauf oder Vermietung", text: "Leere, besenreine Räume braucht es für Besichtigungen, Verkauf und neue Mieter." },
      { h3: "Vor einer Sanierung", text: "Erst räumen, dann entkernen. Beides machen wir auf Wunsch nacheinander." },
      { h3: "Nach dem eigenen Umzug", text: "Was nicht mit in die neue Wohnung soll, holen wir ab und entsorgen es fachgerecht." },
      { h3: "Wenn es einfach zu viel wird", text: "Volle Keller, Dachböden und Garagen räumen wir schnell und ohne Aufwand für Sie." },
    ],
  },
  checklist: {
    h2: "Was wir für Sie räumen",
    intro: "Wir räumen alles, was raus soll, und entsorgen es fachgerecht:",
    items: [
      "Möbel und Sperrmüll",
      "Küchen und Elektrogeräte",
      "Teppiche und Hausrat",
      "Keller, Dachboden und Garage",
      "Abstellräume",
      "Gartenhäuser und Schuppen",
      "Büro- und Gewerbeinventar",
      "Kleinteile, Kartons und Restmüll",
    ],
  },
  steps: {
    h2: "Von der Besichtigung bis zur Übergabe",
    items: [
      { title: "Besichtigung oder Fotos", text: "Bei kleinen Mengen genügen ein paar Fotos per WhatsApp. Für ganze Häuser kommen wir vorbei." },
      { title: "Umfang besprechen", text: "Gemeinsam legen wir fest, was geräumt wird und was bleiben soll." },
      { title: "Angebot mit Festpreis", text: "Das Angebot nennt einen Festpreis für Räumung, Abtransport und Entsorgung." },
      { title: "Termin vereinbaren", text: "Den Räumtag richten wir nach Ihnen, etwa nach dem Übergabetermin oder dem Tag, an dem der Makler kommt." },
      { title: "Räumung und Abtransport", text: "Wir räumen zügig und sorgen für Container und Abtransport." },
      { title: "Sortierung und Entsorgung", text: "Möbelholz, Metall, Elektrogeräte und Restmüll landen getrennt bei den passenden Annahmestellen." },
      { title: "Besenreine Übergabe", text: "Zum Schluss wird gefegt, auch in Keller und Dachboden." },
    ],
  },
  audiences: {
    h2: "Entrümpelung für Privatpersonen, Unternehmen und Einrichtungen",
    intro: "Viele Aufträge kommen nicht von Eigentümern selbst, sondern von Menschen, die für andere handeln. Wir kennen die Abläufe und liefern die Unterlagen, die Sie brauchen.",
    items: [
      {
        h3: "Privatpersonen und Familien",
        text: "Elternhaus nach einem Trauerfall, Wohnung vor dem Umzug ins Pflegeheim oder einfach zu viel im Keller: Wir räumen, entsorgen und übergeben besenrein.",
        link: { href: "/wohnungsaufloesung/", label: "Wohnungsauflösung" },
      },
      {
        h3: "Unternehmen",
        text: "Büros, Lager und Ladenflächen räumen wir bei Umzug, Geschäftsaufgabe oder vor der Neuvermietung und übergeben sie besenrein.",
        link: { href: "/gewerbeaufloesung/", label: "Gewerbeauflösung" },
      },
      {
        h3: "Gesetzliche Berufsbetreuer und Betreuungsbüros",
        text: "Entrümpelung und Umzug für Ihre Betreuten. Wertgegenstände und Unterlagen legen wir nach Absprache beiseite, auf Wunsch mit Fotodokumentation. Die Rechnung stellen wir so aus, wie Sie sie für die Abrechnung brauchen.",
      },
      {
        h3: "Rechtsanwaltskanzleien, Testamentsvollstrecker und Nachlasspfleger",
        text: "Wir räumen Nachlasswohnungen vollständig und übergeben sie besenrein an Vermieter oder Käufer. Dokumente und Wertsachen, die wir finden, sammeln wir und geben sie Ihnen.",
        link: { href: "/nachlassaufloesung/", label: "Nachlassauflösung" },
      },
      {
        h3: "Sozialhilfeträger und soziale Leistungsträger",
        text: "Entrümpelung und Umzug, wenn Sie die Kosten übernehmen. Vorab bekommen Sie einen schriftlichen Kostenvoranschlag für die Kostenübernahme.",
      },
      {
        h3: "Wohlfahrtsverbände und gemeinnützige Träger",
        text: "Wir räumen Wohnungen von Klientinnen und Klienten sowie Lagerräume. Diskret und zum Festpreis, damit Ihre Planung steht.",
      },
      {
        h3: "Pflegeheime und soziale Einrichtungen",
        text: "Entrümpelung und Umzug beim Einzug ins Heim, bei Auszug oder nach einem Todesfall. Wir räumen Zimmer und Wohnungen und nehmen Rücksicht auf Bewohner und Betrieb.",
      },
    ],
  },
  benefits: {
    h2: "Darum räumen Kunden mit uns",
    items: [
      { title: "Wenn danach umgebaut wird", text: "Muss nach der Räumung entkernt oder renoviert werden, machen wir direkt weiter. Eine zweite Firma brauchen Sie nicht." },
      { title: "Schnelle Termine", text: "Oft innerhalb weniger Tage, auch wenn es vor einer Wohnungsübergabe eilt." },
      { title: "Kein Nachverhandeln am Räumtag", text: "Taucht im Keller mehr auf als gedacht, bleibt es beim vereinbarten Preis." },
    ],
  },
  local: {
    h2: "Entrümpelung in Landsberg am Lech und Umgebung",
    paragraphs: [
      "Zuletzt haben wir in Hofstetten ein Wohnzimmer geräumt, in Königsbrunn eine Garage und in Denklingen einen Kellerraum. Vorher- und Nachher-Fotos finden Sie bei den Referenzen.",
      "Kellerabteil in Kaufering, Elternhaus am Ammersee oder Mietwohnung in Augsburg: Wir räumen, sortieren und übergeben besenrein. Ihr Ort fehlt? Rufen Sie an, wir sagen Ihnen gleich, ob wir kommen.",
    ],
  },
  faqs: [
    {
      q: "Wer übernimmt Entrümpelungen und Haushaltsauflösungen in Landsberg am Lech?",
      a: `${whoWeAre} Wir räumen Keller, Wohnungen und ganze Häuser, trennen und entsorgen fachgerecht und übergeben besenrein, in Landsberg am Lech, Kaufering, Buchloe, Augsburg und am Ammersee. Als Richtwert kostet eine Entrümpelung ${ab("entruempelung")}, eine Haushaltsauflösung ${ab("haushaltsaufloesung")}. Den verbindlichen Festpreis gibt es nach der Besichtigung oder anhand von Fotos.`,
    },
    {
      q: "In welchem Umkreis arbeiten Sie?",
      a: "Wir sind in Landsberg am Lech und Kaufering, in Buchloe, in der Ammersee-Region, in Mindelheim, Augsburg, Schongau und im Allgäu im Einsatz. Ihr Ort ist nicht dabei? Fragen Sie gern nach.",
    },
    {
      q: "Was kostet eine Entrümpelung?",
      a: `Vor allem von der Menge und davon, wie weit wir tragen müssen: Ein Kellerabteil am Ausgang ist schneller leer als ein Dachboden im dritten Stock ohne Aufzug. Matratzen, Elektrogeräte und Altholz kosten in der Entsorgung unterschiedlich viel. Als Richtwert: ${ab("entruempelung")}, den Festpreis bekommen Sie oft schon anhand von Fotos.`,
    },
    {
      q: "Wie schnell bekomme ich einen Termin?",
      a: "Eine Besichtigung geht meist kurzfristig. Der Räumtermin hängt von Umfang und Auslastung ab, oft sind es nur wenige Tage.",
    },
    {
      q: "Übernehmen Sie auch kleine Aufträge?",
      a: "Ja. Auch einzelne Keller, Garagen, Dachböden oder Gartenhäuser räumen wir gern.",
    },
    {
      q: "Wer kümmert sich um Container und Entsorgung?",
      a: "Wir. Ob ein Container nötig ist und wie groß, schätzen wir bei der Besichtigung. Abtransport, Sortieren und Entsorgung stecken im Festpreis.",
    },
    {
      q: "Muss ich bei der Räumung anwesend sein?",
      a: "Nein. Wenn feststeht, was bleiben soll, reicht uns der Schlüssel. Auf Wunsch schicken wir Ihnen am Ende Fotos der leeren Räume.",
    },
  ],
};

// Umzüge und Klebevinyl bewusst vorsichtig formuliert: Umfang, Fahrzeuge und Verlegeart werden bei der Besichtigung geklärt.
export const renovierung: SubPage = {
  path: pages.renovierung.href,
  referenzen: "/referenzen/renovierung/",
  name: pages.renovierung.full,
  title: "Renovierung Landsberg: Trockenbau & Boden | J&L Bauprojekte",
  description:
    "Renovierung aus einer Hand: Trockenbau, Laminat- und Vinylböden, Umzüge. In Landsberg am Lech, Kaufering, Buchloe und Augsburg, zum Festpreis.",
  h1: "Renovierung in Landsberg am Lech: Trockenbau, Böden & Umzug aus einer Hand",
  intro:
    "Vor dem Einzug, nach dem Auszug der Mieter oder vor dem Verkauf: Wir bringen Wohnungen und Häuser wieder in Schuss. Mit neuen Wänden und Decken im Trockenbau, Laminat- und Vinylböden und auf Wunsch dem Umzug. Was es kostet, wissen Sie nach der kostenlosen Besichtigung.",
  hero: "trockenbau",
  preselect: ["renovierung"],
  services: {
    h2: "Unsere Leistungen in der Renovierung",
    intro:
      "Wände, Decken, Böden und bei Bedarf der Umzug. Sie können einzeln beauftragen oder alles zusammen, mit einem Ansprechpartner und einem Zeitplan.",
    items: [
      {
        id: "trockenbau",
        h3: "Trockenbau: neue Räume, schnell und sauber",
        text: "Mit Trockenbau ändern Sie Räume ohne großen Dreck: neue Wände, abgehängte Decken, Vorsatzschalen für Leitungen und Dämmung oder ein ausgebautes Dachgeschoss. Wir bauen vom Ständerwerk bis zur streichfertig gespachtelten Fläche.",
        points: [
          "Trennwände und neue Raumaufteilung",
          "Abgehängte Decken",
          "Vorsatzschalen und Installationswände",
          "Dachgeschossausbau",
          "Spachtelung in der gewünschten Qualitätsstufe",
        ],
      },
      {
        id: "bodenverlegung",
        h3: "Bodenverlegung: Laminat und Vinyl",
        text: "Nichts verändert einen Raum so schnell wie ein neuer Boden. Wir reißen den alten Belag raus und verlegen Laminat oder Vinyl mit Trittschalldämmung, Sockelleisten und Übergangsprofilen. Welche Verlegeart zum Untergrund passt, klären wir bei der Besichtigung. Beläge von vor 1993 prüfen wir vorher auf Asbestverdacht.",
        points: ["Laminat", "Vinyl", "Alten Belag entfernen", "Trittschalldämmung, Sockelleisten, Übergangsprofile"],
      },
      {
        id: "umzuege",
        h3: "Umzüge: ein Team für Räumen, Transport und Aufbau",
        text: "Wenn sowieso geräumt oder renoviert wird, nehmen wir den Umzug gleich mit. Wir bauen Möbel ab und wieder auf, transportieren und entsorgen, was nicht mitsoll. Den genauen Umfang besprechen wir bei der Besichtigung.",
        points: [
          "Möbel ab- und aufbauen",
          "Transport in der Region",
          "Kombiniert mit Entrümpelung und Renovierung",
          "Besenreine Übergabe der alten Wohnung",
        ],
      },
      {
        h3: "Vorher: Platz schaffen",
        text: "Vor der Renovierung muss oft erst etwas raus: alte Böden, Verkleidungen, Einbauten oder ein ganzer Hausrat. Entrümpelung und Entkernung übernehmen wir gleich mit.",
      },
    ],
  },
  occasions: {
    h2: "Wann sich eine Renovierung lohnt",
    items: [
      { h3: "Vor dem Einzug", text: "Nach dem Kauf einer Bestandsimmobilie machen wir die Räume bezugsfertig, bevor die Möbel kommen." },
      { h3: "Nach dem Mieterwechsel", text: "Neuer Boden, glatte Wände: Die Wohnung ist schnell wieder vermietbar." },
      { h3: "Vor dem Verkauf", text: "Frische Böden und saubere Wände machen Besichtigungen leichter." },
      { h3: "Neue Raumaufteilung", text: "Aus einem großen Raum werden zwei oder umgekehrt. Mit Trockenbau geht das ohne viel Schmutz." },
      { h3: "Dachgeschoss ausbauen", text: "Aus dem ungenutzten Dachboden wird Wohnraum, mit Trockenbau und neuem Boden." },
      { h3: "Umzug in eine kleinere Wohnung", text: "Räumung, Umzug und Renovierung der alten Wohnung aus einer Hand, auch beim Umzug ins Pflegeheim." },
    ],
  },
  checklist: {
    h2: "Was wir bei einer Renovierung übernehmen",
    intro: "Je nach Vorhaben kombinieren wir:",
    items: [
      "Trennwände im Trockenbau",
      "Abgehängte Decken",
      "Vorsatzschalen und Installationswände",
      "Dachgeschossausbau",
      "Spachteln bis streichfertig",
      "Laminat verlegen",
      "Vinyl verlegen",
      "Alten Bodenbelag entfernen",
      "Sockelleisten und Übergangsprofile",
      "Möbel ab- und aufbauen",
    ],
  },
  steps: {
    h2: "Von der Idee bis zum fertigen Raum",
    items: [
      { title: "Anruf oder Anfrage", text: "Erzählen Sie uns, was sich ändern soll: neue Raumaufteilung, frische Wände oder ein anderer Boden. Fotos helfen." },
      { title: "Kostenlose Besichtigung", text: "Vor Ort messen wir auf und prüfen, ob der Untergrund eben genug für Laminat oder Vinyl ist und wo Trockenbau sinnvoll ist." },
      { title: "Festpreis und Termin", text: "Sie bekommen Festpreis und Starttermin. Muss vorher entrümpelt oder entkernt werden, steht das gleich mit im Zeitplan." },
      { title: "Ausführung und Übergabe", text: "Wir decken ab, was bleibt, bauen, spachteln und verlegen und übergeben die Räume bezugsfertig." },
    ],
  },
  benefits: {
    h2: "Darum renovieren Eigentümer und Vermieter mit uns",
    items: [
      { title: "Keine Wartezeit zwischen den Gewerken", text: "Räumen, Entkernen, Trockenbau und Boden liegen in einer Hand. Niemand wartet darauf, dass die vorige Firma fertig wird." },
      { title: "Ein Preis für das ganze Vorhaben", text: "Sie bekommen kein Angebot pro Gewerk, sondern einen Festpreis für alles, was wir übernehmen." },
      { title: "Termintreu und sauber", text: "Wir nennen einen Termin, halten ihn und übergeben besenrein, fertig für Einzug oder Verkauf." },
    ],
  },
  local: {
    h2: "Renovierung in Landsberg am Lech und Umgebung",
    paragraphs: [
      "Zuletzt haben wir in Germaringen einen Wohnraum renoviert: abgehängte Decke mit eingelassenen Spots, dazu Wandleuchten. Die Bilder dazu stehen bei den Referenzen unter Renovierung.",
      "Mietwohnung in Kaufering, Reihenhaus in Buchloe oder Dachgeschoss am Ammersee: Wir übernehmen Trockenbau, Bodenverlegung und auf Wunsch den Umzug. Wenn vorher entrümpelt oder entkernt werden muss, machen wir das auch.",
    ],
  },
  faqs: [
    {
      q: "Wer renoviert in Landsberg am Lech und Umgebung?",
      a: `${whoWeAre} Wir bauen Trockenbauwände, verlegen Laminat und Vinyl und übernehmen Umzüge, auf Wunsch direkt nach Entrümpelung oder Entkernung und mit einem Ansprechpartner. Als Richtwert kostet eine Trockenbauwand ${ab("trockenbau")}, Boden verlegen ${ab("bodenverlegung")} zuzüglich Belag. Den Festpreis nennen wir nach der kostenlosen Besichtigung.`,
    },
    {
      q: "Verlegen Sie auch Parkett oder Fliesen?",
      a: "Nein. Wir verlegen Laminat und Vinyl, dafür mit allem, was dazugehört: vom Entfernen des alten Belags bis zur letzten Sockelleiste.",
    },
    {
      q: "Können Sie Renovierung und Umzug verbinden?",
      a: "Ja. Gerade beim Umzug in eine kleinere Wohnung oder ins Pflegeheim übernehmen wir Räumung, Transport und die Renovierung der alten Wohnung in einem Zug. Den genauen Umfang klären wir bei der Besichtigung.",
    },
    {
      q: "Wie lange dauert eine Trockenbauwand?",
      a: "Das hängt von Größe, Dämmung und Spachtelstufe ab. Den Zeitplan bekommen Sie zusammen mit dem Festpreis nach der Besichtigung.",
    },
    {
      q: "Was kostet eine Renovierung?",
      a: `Als Richtwert: Spachteln und Streichen ${ab("renovierung")}, eine Trockenbauwand ${ab("trockenbau")}, Laminat oder Vinyl verlegen ${ab("bodenverlegung")} zuzüglich Belag. Beim Trockenbau zählen Wandfläche, Dämmung und Spachtelstufe, beim Boden Fläche, Belag und der Zustand des Untergrunds. Den Festpreis nennen wir Ihnen nach der Besichtigung.`,
    },
    {
      q: "Was passiert mit dem alten Boden?",
      a: "Wir reißen ihn raus und entsorgen ihn fachgerecht. Stammt er von vor 1993, klären wir vorher, ob Asbest drin sein kann.",
    },
  ],
};
