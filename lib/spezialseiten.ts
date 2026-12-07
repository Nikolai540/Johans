import type { SubPage } from "./subpages";
import { ab } from "./preise";

// Spezialseiten zu Haushaltsauflösung (Gewerbe, Messie, Wohnung, Nachlass, Keller, Container) und Entkernung
// (Wanddurchbruch, Demontage, Fliesen und Boden, Rückbau, kleinere Abbrucharbeiten).
// Container stellen Partnerbetriebe, J&L organisiert. Größen sind übliche Standardgrößen, keine Zusage für jede Größe.

export const gewerbeaufloesung: SubPage = {
  path: "/gewerbeaufloesung/",
  referenzen: "/referenzen/entruempelung/",
  name: "Gewerbeauflösung & Betriebsauflösung",
  title: "Gewerbeauflösung in Landsberg & Augsburg | J&L Bauprojekte",
  description:
    "Gewerbeauflösung, Firmenauflösung und Büroentrümpelung in Landsberg am Lech, Augsburg und im Allgäu: Lager räumen, Demontage, Akten fachgerecht entsorgen, besenreine Übergabe zum Festpreis.",
  h1: "Gewerbeauflösung & Betriebsauflösung in Landsberg am Lech und Augsburg",
  intro:
    "Büro, Praxis, Werkstatt oder Lager: Wir lösen Ihren Betrieb diskret und pünktlich auf. Inventar raus, Einbauten abbauen, Akten und Wertstoffe fachgerecht entsorgen. Zum Übergabetermin ist die Fläche besenrein. Der Preis steht fest, bevor der erste Karton geht.",
  hero: "entkernung",
  preselect: ["entruempelung"],
  services: {
    h2: "Was zu einer Gewerbeauflösung gehört",
    intro:
      "Bei einer Firmenauflösung kostet jeder Tag Miete. Wir planen rückwärts vom Übergabetermin und erledigen alles mit einem Team, vom ersten Karton bis zur besenreinen Fläche.",
    items: [
      {
        h3: "Büroentrümpelung",
        text: "Schreibtische, Schränke, Stühle, Teeküche und Technik: Wir räumen Büros und Praxen vollständig und trennen dabei Holz, Metall, Elektroaltgeräte und Restmüll.",
      },
      {
        h3: "Lager räumen",
        text: "Regale voller Restbestände, Paletten, Verpackungen und Altmaterial: Wir räumen Lager und Hallen auch bei großen Mengen und kümmern uns um den Abtransport.",
      },
      {
        h3: "Demontage und Industrie-Demontage",
        text: "Regalanlagen, Werkbänke, Einbauküchen, Trennwände und kleinere Anlagen bauen wir ab. Was verkauft oder mitgenommen werden soll, bauen wir vorsichtig aus.",
      },
      {
        h3: "Akten und Datenträger",
        text: "Geschäftsunterlagen gehören nicht in den Container. Akten und Datenträger entsorgen wir getrennt und datenschutzgerecht.",
      },
      {
        h3: "Fachgerechte Entsorgung",
        text: "Inventar, Elektroaltgeräte und Gewerbeabfall trennen wir nach Wertstoffen und geben sie bei zugelassenen Entsorgern ab.",
      },
      {
        h3: "Besenreine Übergabe",
        text: "Am Ende ist die Fläche besenrein, fertig für Vermieter, Nachmieter oder Umbau.",
      },
    ],
  },
  occasions: {
    h2: "Wann Unternehmen uns rufen",
    items: [
      { h3: "Betriebsaufgabe", text: "Ruhestand ohne Nachfolger oder Geschäftsaufgabe: Wir räumen, damit Sie sich um den Rest kümmern können." },
      { h3: "Umzug in neue Räume", text: "Was nicht mitkommt, räumen wir aus den alten Räumen, pünktlich zum Mietende." },
      { h3: "Insolvenz und Nachlass", text: "Für Insolvenzverwalter, Erben und Vermieter räumen wir diskret und dokumentieren auf Wunsch den Ablauf." },
      { h3: "Mieterwechsel", text: "Vermieter von Gewerbeflächen bekommen die Fläche schnell wieder leer und vermietbar." },
      { h3: "Umbau", text: "Vor der Sanierung räumen wir die Fläche und übernehmen auf Wunsch gleich die Entkernung." },
      { h3: "Verkleinerung", text: "Lagerfläche verkleinern, Archive auflösen, alte Technik loswerden. Auch in Etappen." },
    ],
  },
  checklist: {
    h2: "Was wir bei einer Betriebsauflösung räumen",
    intro: "Bei Betriebsauflösungen kommt meist das hier raus:",
    items: [
      "Büromöbel und Schränke",
      "Computer, Drucker und Elektroaltgeräte",
      "Akten und Archive",
      "Regale und Regalanlagen",
      "Werkbänke und Werkstatteinrichtung",
      "Restbestände und Verpackungen",
      "Teeküchen und Einbauten",
      "Teppiche und Bodenbeläge",
    ],
  },
  steps: {
    h2: "So läuft Ihre Gewerbeauflösung ab",
    items: [
      { title: "Anfrage", text: "Sie nennen uns Fläche, Branche und den Tag, an dem die Schlüssel zurückgehen." },
      { title: "Besichtigung", text: "Wir sehen uns die Räume an und klären, was entsorgt, demontiert oder übernommen wird." },
      { title: "Festpreis und Zeitplan", text: "Das Angebot enthält den Festpreis und einen Zeitplan, rückwärts gerechnet vom Übergabetermin, bei Bedarf in Etappen." },
      { title: "Räumung und Übergabe", text: "Wir räumen, bauen Regale und Einbauten ab, entsorgen Akten getrennt und übergeben die Fläche besenrein an den Vermieter." },
    ],
  },
  benefits: {
    h2: "Was Betrieben bei der Auflösung wichtig ist",
    items: [
      { title: "Diskret", text: "Neutrales Auftreten, kein Aufsehen bei Kunden, Nachbarn oder Mitarbeitenden." },
      { title: "Schnell vor Ort", text: "Die Besichtigung klappt meist kurzfristig, auch wenn das Mietende schon nah ist." },
      { title: "Rückbau inklusive", text: "Trennwände, Teeküche oder Bodenbeläge, die laut Mietvertrag raus müssen, bauen wir gleich mit zurück." },
    ],
  },
  local: {
    h2: "Gewerbeauflösung in Landsberg, Augsburg und Umgebung",
    paragraphs: [
      "Zuletzt haben wir eine Gewerbefläche in München-Laim geräumt: Einrichtung und Restbestände raus aus der Halle, danach war die Fläche leer und besenrein, die Fotos stehen bei den Referenzen. Meist sind die Wege aber kürzer, in Landsberg am Lech, Kaufering, Buchloe, der Ammersee-Region, Mindelheim, Augsburg, Schongau und im Allgäu.",
      "Arztpraxis in Landsberg, Handwerksbetrieb im Allgäu oder Lagerhalle in Augsburg: Wir räumen zum Termin und übergeben besenrein.",
    ],
  },
  faqs: [
    {
      q: "Was kostet eine Gewerbeauflösung?",
      a: "Teuer wird es vor allem durch Demontage und große Mengen Elektroaltgeräte: Regalanlagen, Werkbänke oder eine ganze Serverecke. Reine Büroflächen sind günstiger. Nach der kostenlosen Besichtigung bekommen Sie einen Festpreis.",
    },
    {
      q: "Wie schnell können Sie räumen?",
      a: "Das richtet sich nach Ihrem Mietende. Nennen Sie uns den Termin, wir rechnen rückwärts und sagen Ihnen, wann wir anfangen müssen.",
    },
    {
      q: "Was passiert mit Akten und Datenträgern?",
      a: "Wir entsorgen sie getrennt vom übrigen Inventar und datenschutzgerecht.",
    },
    {
      q: "Können Sie auch während des laufenden Betriebs räumen?",
      a: "Ja. Wir räumen in Etappen oder außerhalb Ihrer Öffnungszeiten, damit der Betrieb so wenig wie möglich gestört wird.",
    },
    {
      q: "Übernehmen Sie auch die Entkernung danach?",
      a: "Ja. Nach der Räumung entkernen wir die Fläche auf Wunsch für den Umbau oder den Nachmieter.",
    },
  ],
};

export const messie: SubPage = {
  path: "/messie-wohnung-entruempeln/",
  name: "Messie-Wohnung entrümpeln",
  title: "Messie-Wohnung räumen in Landsberg | J&L Bauprojekte",
  description:
    "Messie-Entrümpelung und Spezialentrümpelung in Landsberg am Lech, Augsburg und im Allgäu: diskrete Räumung, komplette Entsorgung auch bei Extrem-Müll, fachgerechte Mülltrennung, Festpreis.",
  h1: "Messie-Wohnung räumen in Landsberg am Lech und Augsburg: diskret und respektvoll",
  intro:
    "Eine stark vermüllte Wohnung belastet Betroffene, Angehörige und Vermieter. Wir räumen diskret und ohne Vorwürfe, die Nachbarn bekommen wenig mit. Alles wird sortiert und fachgerecht entsorgt. Danach kann gereinigt und renoviert werden.",
  hero: "sperrmuell",
  preselect: ["entruempelung"],
  services: {
    h2: "Unsere Messie-Entrümpelung",
    intro:
      "Eine Spezialentrümpelung ist mehr als Möbel tragen. Wir arbeiten mit Schutzausrüstung, in Ruhe und mit Respekt vor den Bewohnern.",
    items: [
      {
        h3: "Diskrete Räumung",
        text: "Unauffälliges Auftreten, kurze Wege zum Container, Arbeiten zu Zeiten, die wenig Aufsehen erregen. Was wir sehen, bleibt unter uns.",
      },
      {
        h3: "Respektvoller Umgang",
        text: "Wir urteilen nicht. Gemeinsam legen wir vorher fest, was bleibt. Dokumente, Fotos und Wertsachen legen wir beim Räumen für Sie beiseite.",
      },
      {
        h3: "Komplette Räumung",
        text: "Wir räumen die Wohnung komplett, auch bei Extrem-Müll, verdorbenen Lebensmitteln und Räumen, die bis unter die Decke zugestellt sind.",
      },
      {
        h3: "Fachgerechte Mülltrennung",
        text: "Restmüll, Wertstoffe, Elektroaltgeräte und Sperrmüll trennen wir und entsorgen sie über zugelassene Entsorger.",
      },
      {
        h3: "Vorbereitung für Reinigung",
        text: "Am Ende ist die Wohnung leer und besenrein, fertig für Grundreinigung, Geruchsneutralisation und Renovierung. Wie es danach weitergeht, besprechen wir bei der Besichtigung.",
      },
      {
        h3: "Danach renovieren",
        text: "Auf Wunsch entfernen wir anschließend alte Böden und Verkleidungen und verlegen neue Böden, damit die Wohnung wieder bewohnbar oder vermietbar wird.",
      },
    ],
  },
  occasions: {
    h2: "Wer uns ruft",
    items: [
      { h3: "Angehörige", text: "Wenn Eltern oder Geschwister es allein nicht mehr schaffen, räumen wir behutsam und in Absprache mit der Familie." },
      { h3: "Vermieter", text: "Nach Auszug oder Räumungsklage bringen wir die Wohnung wieder in einen vermietbaren Zustand." },
      { h3: "Betreuer", text: "Für gesetzliche Betreuer übernehmen wir die Räumung und stimmen jeden Schritt ab." },
      { h3: "Erben", text: "Im Nachlass räumen wir auch stark vermüllte Wohnungen, wenn Sie selbst nicht vor Ort sein können." },
      { h3: "Hausverwaltungen", text: "Bei Geruch, Ungeziefer oder Beschwerden im Haus handeln wir schnell und diskret." },
      { h3: "Betroffene selbst", text: "Wer einen Neuanfang will, bekommt bei uns Hilfe ohne Vorwürfe." },
    ],
  },
  checklist: {
    h2: "Was wir aus Messie-Wohnungen räumen",
    intro: "Wir räumen alles, was raus soll:",
    items: [
      "Hausmüll und verdorbene Lebensmittel",
      "Zeitungen, Kartons und Verpackungen",
      "Sperrmüll und Möbel",
      "Kleidung und Textilien",
      "Elektroaltgeräte",
      "Teppiche und alte Bodenbeläge",
      "Keller, Dachboden und Balkon",
      "Gegenstände im Treppenhaus",
    ],
  },
  steps: {
    h2: "So läuft die Messie-Entrümpelung ab",
    items: [
      { title: "Vertrauliches Gespräch", text: "Sie schildern die Lage am Telefon oder per WhatsApp, gern mit Fotos. Alles bleibt vertraulich." },
      { title: "Besichtigung", text: "Wir sehen uns die Wohnung an und klären, was bleiben soll und was beiseitegelegt wird." },
      { title: "Festpreis", text: "Auch bei sehr vollen Wohnungen bekommen Sie vorab einen Festpreis." },
      { title: "Räumung und Übergabe", text: "Wir räumen Raum für Raum, trennen den Müll und übergeben die Wohnung leer, bereit für Reinigung und Renovierung." },
    ],
  },
  benefits: {
    h2: "Worauf sich Angehörige und Vermieter verlassen können",
    items: [
      { title: "Diskret", text: "Kein Aufsehen in der Nachbarschaft und Stillschweigen über das, was wir sehen." },
      { title: "Erfahren", text: "Über 270 Projekte in der Region, schwierige Räumungen eingeschlossen." },
      { title: "Ohne Vorwürfe", text: "Wir reden nicht darüber, wie es so weit kam, sondern darüber, was als Nächstes passiert." },
    ],
  },
  local: {
    h2: "Messie-Entrümpelung in Landsberg, Augsburg und Umgebung",
    paragraphs: [
      "In Mehrfamilienhäusern in Augsburg oder Landsberg geht es oft vor allem um die Nachbarn. Wir tragen in Säcken und Kartons hinaus, ohne den Hausflur zuzustellen, und stimmen die Räumzeiten mit Ihnen ab.",
      "Angehörige, die weiter weg wohnen, halten wir mit Fotos auf dem Laufenden. Für gesetzliche Betreuer dokumentieren wir den Ablauf auf Wunsch.",
    ],
  },
  faqs: [
    {
      q: "Was kostet es, eine Messie-Wohnung zu räumen?",
      a: "Mehr als die Wohnungsgröße zählt, wie hoch und dicht es liegt und ob Essensreste, Schimmel oder Tierkot dabei sind. Fotos geben einen ersten Eindruck, den Festpreis machen wir meist nach der Besichtigung.",
    },
    {
      q: "Bekommen die Nachbarn etwas mit?",
      a: "So wenig wie möglich. Wir arbeiten neutral, zügig und zu Zeiten, die wenig Aufsehen erregen.",
    },
    {
      q: "Muss ich bei der Räumung dabei sein?",
      a: "Nein. Für Betroffene ist es oft leichter, wenn sie nicht zusehen müssen. Wir klären vorher, was bleibt, und melden uns, wenn wir auf etwas Persönliches stoßen.",
    },
    {
      q: "Was passiert mit Dokumenten und Wertsachen?",
      a: "Alles, was nach Dokumenten, Fotos oder Wertsachen aussieht, sammeln wir in einem Karton. Den bekommen Sie bei der Übergabe, nichts davon landet im Container.",
    },
    {
      q: "Reinigen Sie die Wohnung auch?",
      a: "Wir übergeben die Wohnung leer und besenrein, vorbereitet für Grundreinigung und Geruchsneutralisation. Wie die Reinigung danach erfolgt, klären wir bei der Besichtigung.",
    },
  ],
};

export const wohnungsaufloesung: SubPage = {
  path: "/wohnungsaufloesung/",
  referenzen: "/referenzen/entruempelung/",
  name: "Wohnungsauflösung",
  title: "Wohnungsauflösung in Landsberg & Augsburg | J&L Bauprojekte",
  description:
    "Wohnungsauflösung in Landsberg am Lech, Kaufering, Augsburg, am Ammersee und im Allgäu: Mietwohnung oder Eigentumswohnung komplett räumen, Entsorgung inklusive, besenrein zum Übergabetermin, Festpreis nach Besichtigung.",
  h1: "Wohnungsauflösung in Landsberg am Lech: leer und besenrein zum Übergabetermin",
  intro:
    "Wir räumen Miet- und Eigentumswohnungen komplett, vom Wohnzimmer bis zum Kellerabteil. Container, Abtransport und Entsorgung übernehmen wir. Zum vereinbarten Termin ist die Wohnung leer und besenrein. Den Festpreis kennen Sie vorher.",
  hero: "sperrmuell",
  preselect: ["haushaltsaufloesung"],
  services: {
    h2: "Was zu einer Wohnungsauflösung gehört",
    intro:
      "Bei einer Wohnungsauflösung drängt meist ein Termin, etwa die Übergabe an den Vermieter oder der Verkauf. Wir planen vom Übergabetermin aus und erledigen alles mit einem Team.",
    items: [
      {
        h3: "Möbel und Hausrat",
        text: "Schränke, Betten, Sofas, Geschirr, Kleidung und Bücher: Wir räumen alles, was nicht mehr gebraucht wird, und tragen es aus der Wohnung.",
      },
      {
        h3: "Küche und Elektrogeräte",
        text: "Einbauküchen bauen wir ab, Herd, Kühlschrank und Waschmaschine geben wir als Elektroaltgeräte getrennt zur Entsorgung.",
      },
      {
        h3: "Keller, Dachboden und Balkon",
        text: "Zur Wohnung gehörende Kellerabteile, Dachbodenverschläge und Balkone räumen wir mit, damit bei der Übergabe nichts übrig bleibt.",
      },
      {
        h3: "Was bleibt, legen wir fest",
        text: "Vor der Räumung klären wir gemeinsam, was Sie behalten möchten. Papiere, Fotos und Wertsachen, die wir beim Räumen finden, legen wir für Sie beiseite.",
      },
      {
        h3: "Fachgerechte Entsorgung",
        text: "Holz, Metall, Elektrogeräte und Restmüll trennen wir und geben sie bei zugelassenen Entsorgern ab.",
      },
      {
        h3: "Danach renovieren",
        text: "Auf Wunsch entfernen wir alte Böden und Verkleidungen, verlegen neue Böden oder übernehmen Trockenbauarbeiten. So ist die Wohnung schnell wieder vermietbar.",
      },
    ],
  },
  occasions: {
    h2: "Wann eine Wohnungsauflösung ansteht",
    items: [
      { h3: "Umzug ins Pflegeheim", text: "Oft muss die Wohnung zum Monatsende frei sein, kurz nachdem der Heimplatz zugesagt wurde. Wir richten uns danach." },
      { h3: "Kündigung und Auszug", text: "Vor der Übergabe an den Vermieter räumen wir die Wohnung leer und besenrein." },
      { h3: "Verkauf", text: "Leere Räume braucht es für Besichtigungen, Fotos und die Übergabe an die Käufer." },
      { h3: "Mieterwechsel", text: "Vermieter bekommen die Wohnung nach dem Auszug schnell wieder leer, auch wenn der Vormieter viel zurückgelassen hat." },
      { h3: "Zusammenziehen", text: "Zwei Haushalte werden einer. Was doppelt ist, holen wir ab und entsorgen es." },
      { h3: "Vor einer Sanierung", text: "Ist die Wohnung leer, können wir Böden und Einbauten gleich mit herausnehmen." },
    ],
  },
  checklist: {
    h2: "Was wir aus der Wohnung räumen",
    intro: "Typischerweise räumen und entsorgen wir:",
    items: [
      "Möbel und Sperrmüll",
      "Einbauküchen",
      "Elektrogeräte",
      "Teppiche und Gardinen",
      "Kleidung und Textilien",
      "Geschirr, Bücher und Hausrat",
      "Kellerabteil und Dachbodenverschlag",
      "Balkonmöbel und Pflanzkübel",
    ],
  },
  steps: {
    h2: "So läuft Ihre Wohnungsauflösung ab",
    items: [
      { title: "Besichtigung oder Fotos", text: "Schicken Sie uns von jedem Zimmer ein Foto, auch von Keller und Balkon. Große Wohnungen sehen wir uns lieber vor Ort an." },
      { title: "Festpreis", text: "Das Angebot nennt den Festpreis für die ganze Wohnung, Einbauküche und Kellerabteil eingeschlossen, wenn sie mit raus sollen." },
      { title: "Termin", text: "Steht die Übergabe an den Vermieter fest, legen wir den Räumtag davor, mit etwas Puffer." },
      { title: "Räumung und Übergabe", text: "Wir räumen, trennen und entsorgen. Danach ist die Wohnung leer und gefegt, bereit für die Abnahme." },
    ],
  },
  benefits: {
    h2: "Was Mietern, Erben und Vermietern hilft",
    items: [
      { title: "Pünktlich zum Termin", text: "Wir richten uns nach dem Übergabetermin, auch wenn es kurzfristig wird." },
      { title: "Bereit für die Abnahme", text: "Was laut Mietvertrag raus muss, etwa Einbauküche oder alter Teppich, bauen wir gleich mit aus." },
      { title: "Renovieren im Anschluss", text: "Sollen die Wände frisch und der Boden neu sein, machen wir nach der Räumung direkt weiter." },
    ],
  },
  local: {
    h2: "Wohnungsauflösung in Landsberg, Augsburg und Umgebung",
    paragraphs: [
      "Zuletzt haben wir zum Beispiel in Penzing ein Arbeitszimmer mit Schrank, Regalen und Büchern leer geräumt, die Fotos stehen bei den Referenzen.",
      "Sie wohnen weiter weg? Den Schlüssel bekommen wir von Ihnen, der Hausverwaltung oder den Nachbarn. Fotos vom Zwischenstand und die Abnahme stimmen wir per Telefon oder WhatsApp ab.",
    ],
  },
  faqs: [
    {
      q: "Was kostet eine Wohnungsauflösung?",
      a: `Als Richtwert: ${ab("haushaltsaufloesung")}, besenrein übergeben. Neben der Größe zählen Stockwerk und Aufzug, ob die Einbauküche mit raus soll und wie voll Keller und Dachboden sind. Fotos von allen Räumen reichen oft für einen Festpreis.`,
    },
    {
      q: "Wie schnell können Sie räumen?",
      a: "Meist innerhalb weniger Tage nach der Besichtigung. Drängt der Übergabetermin, sagen Sie es gleich am Telefon.",
    },
    {
      q: "Muss ich bei der Räumung dabei sein?",
      a: "Nur zur Besichtigung und, wenn Sie möchten, zur Abnahme. Dazwischen räumen wir allein.",
    },
    {
      q: "Bauen Sie auch die Einbauküche ab?",
      a: "Ja. Wir bauen Küchen und andere Einbauten ab und entsorgen sie, auf Wunsch auch alte Böden und Verkleidungen.",
    },
    {
      q: "Räumen Sie Keller und Dachboden mit?",
      a: "Ja. Kellerabteil, Dachbodenverschlag und Balkon gehören bei uns zur Wohnungsauflösung dazu, wenn Sie das möchten.",
    },
  ],
};

export const nachlassaufloesung: SubPage = {
  path: "/nachlassaufloesung/",
  name: "Nachlassauflösung nach einem Todesfall",
  title: "Nachlassauflösung in Landsberg & Augsburg | J&L Bauprojekte",
  description:
    "Nachlassauflösung und Haushaltsauflösung im Todesfall in Landsberg am Lech, Augsburg, am Ammersee und im Allgäu: Wir räumen mit Rücksicht, legen Dokumente und Erinnerungsstücke beiseite und übergeben besenrein zum Festpreis.",
  h1: "Nachlassauflösung in Landsberg am Lech: in Ruhe und mit Rücksicht",
  intro:
    "Nach einem Todesfall müssen Erben und Angehörige oft eine ganze Wohnung oder ein Haus räumen, neben allem anderen, was gerade zu tun ist. Wir nehmen Ihnen diese Arbeit ab. Was Sie behalten möchten, legen wir vorher gemeinsam fest. Den Rest räumen und entsorgen wir, und am Ende sind die Räume besenrein.",
  hero: "sperrmuell",
  preselect: ["haushaltsaufloesung"],
  services: {
    h2: "Was wir bei einer Nachlassauflösung übernehmen",
    intro:
      "Ein Nachlass ist mehr als Möbel. Wir arbeiten in Ruhe, sprechen jeden Schritt mit Ihnen ab und gehen mit den Sachen des Verstorbenen sorgfältig um.",
    items: [
      {
        h3: "Erst sichten, dann räumen",
        text: "Bei der Besichtigung gehen wir mit Ihnen durch die Räume. Was in der Familie bleiben soll, markieren wir oder stellen es zur Seite.",
      },
      {
        h3: "Dokumente und Erinnerungsstücke",
        text: "Papiere, Fotos, Briefe, Schmuck oder Bargeld, die wir beim Räumen finden, legen wir beiseite und geben sie Ihnen.",
      },
      {
        h3: "Haus oder Wohnung komplett",
        text: "Wir räumen alle Zimmer, Keller, Dachboden, Garage und Gartenhaus. Danach ist das Gebäude leer.",
      },
      {
        h3: "Fachgerechte Entsorgung",
        text: "Was niemand aus der Familie übernimmt, trennen wir nach Möbelholz, Elektrogeräten und Restmüll. Container und Abtransport organisieren wir.",
      },
      {
        h3: "Auch aus der Ferne",
        text: "Sie wohnen weit weg? Wir stimmen uns per Telefon oder WhatsApp ab und schicken Ihnen Fotos vom Zwischenstand und von der fertigen Räumung.",
      },
      {
        h3: "Vorbereiten für Verkauf oder Vermietung",
        text: "Auf Wunsch entfernen wir anschließend alte Böden und Verkleidungen oder renovieren, damit das Haus oder die Wohnung verkauft oder vermietet werden kann.",
      },
    ],
  },
  occasions: {
    h2: "Wer uns ruft",
    items: [
      { h3: "Erben", text: "Wir räumen die geerbte Wohnung oder das Elternhaus, auch wenn Sie selbst nicht vor Ort sein können." },
      { h3: "Angehörige", text: "Wenn die Kraft fehlt, alles selbst durchzugehen, übernehmen wir die Arbeit in Absprache mit der Familie." },
      { h3: "Vermieter", text: "Nach dem Tod eines Mieters räumen wir die Wohnung in Abstimmung mit den Erben." },
      { h3: "Betreuer", text: "Stirbt jemand, den ein Betreuer begleitet hat, räumen wir in Absprache mit Betreuer und Erben." },
      { h3: "Vor dem Hausverkauf", text: "Makler und Käufer wollen das Haus leer sehen. Wir räumen so, dass der Notartermin nicht wackelt." },
      { h3: "Bei stark vermüllten Wohnungen", text: "Auch wenn eine Wohnung im Nachlass stark vermüllt ist, räumen wir sie diskret." },
    ],
  },
  checklist: {
    h2: "Was wir im Nachlass räumen",
    intro: "Wir räumen alles, was nicht in der Familie bleibt:",
    items: [
      "Möbel und Sperrmüll",
      "Küchen und Elektrogeräte",
      "Kleidung und Wäsche",
      "Geschirr, Bücher und Hausrat",
      "Teppiche und Gardinen",
      "Keller und Dachboden",
      "Garage, Werkstatt und Gartenhaus",
      "Kleinteile, Kartons und Restmüll",
    ],
  },
  steps: {
    h2: "So läuft die Nachlassauflösung ab",
    items: [
      { title: "Gespräch", text: "Rufen Sie an, wenn es für Sie passt. Ein erstes Gespräch geht auch ohne Fotos." },
      { title: "Besichtigung", text: "Wir sehen uns die Räume an und legen mit Ihnen fest, was bleibt und was beiseitegelegt wird." },
      { title: "Festpreis", text: "Sie bekommen einen Festpreis, den Sie in Ruhe mit Ihren Miterben abstimmen können, bevor Sie zusagen." },
      { title: "Räumung und Übergabe", text: "Wir räumen, sortieren Verwertbares aus und übergeben Haus oder Wohnung besenrein, bereit für Verkauf oder Vermietung." },
    ],
  },
  benefits: {
    h2: "Was Erben bei uns erwarten können",
    items: [
      { title: "Mit Rücksicht", text: "Wir nehmen uns Zeit und gehen sorgfältig mit dem um, was der Verstorbene hinterlassen hat." },
      { title: "Für Erbengemeinschaften", text: "Wir sprechen mit allen, die mitentscheiden, und halten fest, was vereinbart ist." },
      { title: "Auch aus der Ferne", text: "Wohnen Sie weit weg, reicht ein Termin vor Ort. Den Stand erfahren Sie über Fotos per WhatsApp." },
    ],
  },
  local: {
    h2: "Nachlassauflösung in Landsberg, Augsburg und Umgebung",
    paragraphs: [
      "Nachlässe räumen wir in Landsberg am Lech, Kaufering, Buchloe, der Ammersee-Region, Mindelheim, Augsburg, Schongau und im Allgäu, oft in Häusern, in denen jemand jahrzehntelang gelebt hat. Dann ist auch der Dachboden voll, und in der Garage steht noch die Werkbank.",
      "Elternhaus am Ammersee, Wohnung in Augsburg oder Bauernhaus im Allgäu: Wir räumen und übergeben besenrein, auch wenn Sie selbst weit weg wohnen.",
    ],
  },
  faqs: [
    {
      q: "Was kostet eine Nachlassauflösung?",
      a: `Als Richtwert: ${ab("haushaltsaufloesung")}. Die Menge entscheidet, und bei einem Nachlass ist es oft ein ganzes Haus mit Keller, Dachboden und Garage. Dazu kommen Zugang und Entsorgung. Nach der Besichtigung steht der Preis fest.`,
    },
    {
      q: "Muss ich bei der Räumung dabei sein?",
      a: "Nein. Wir gehen vorher gemeinsam durch die Räume und räumen danach allein. Fotos vom Zwischenstand schicken wir Ihnen per WhatsApp.",
    },
    {
      q: "Was passiert mit persönlichen Dokumenten und Fotos?",
      a: "Papiere, Fotos, Briefe und Wertsachen, die wir finden, legen wir beiseite und geben sie Ihnen. Was Sie vorab markiert haben, bleibt ohnehin stehen.",
    },
    {
      q: "Wie schnell können Sie räumen?",
      a: "Das bestimmen Sie. Manche Erben brauchen erst Zeit, bei anderen steht schon der Verkauf an. Nach der Besichtigung finden wir einen Räumtag, der passt.",
    },
    {
      q: "Räumen Sie auch ein ganzes Haus?",
      a: "Ja. Wir räumen Wohnungen und Häuser komplett, mit Keller, Dachboden, Garage und Gartenhaus.",
    },
  ],
};

export const kellerEntruempelung: SubPage = {
  path: "/keller-dachboden-garage-entruempeln/",
  referenzen: "/referenzen/entruempelung/",
  name: "Keller, Dachboden und Garage entrümpeln",
  title: "Keller & Dachboden entrümpeln in Landsberg | J&L Bauprojekte",
  description:
    "Kellerentrümpelung, Dachboden räumen und Garage entrümpeln in Landsberg am Lech, Kaufering, Augsburg, am Ammersee und im Allgäu. Auch kleine Aufträge, Entsorgung inklusive, Festpreis nach Fotos oder Besichtigung.",
  h1: "Keller, Dachboden und Garage entrümpeln in Landsberg am Lech",
  intro:
    "Ein voller Keller, ein zugestellter Dachboden oder eine Garage, in die kein Auto mehr passt: Wir räumen auch einzelne Räume. Sie zeigen uns, was raus soll, wir tragen es weg und entsorgen es fachgerecht. Den Festpreis bekommen Sie vorher, oft schon anhand von Fotos.",
  hero: "sperrmuell",
  preselect: ["entruempelung"],
  services: {
    h2: "Was wir für Sie räumen",
    intro:
      "Kleine Aufträge nehmen wir gern. Ob ein einzelnes Kellerabteil oder Keller, Dachboden und Garage zusammen: Sie haben einen Ansprechpartner und einen Preis.",
    items: [
      {
        h3: "Kellerentrümpelung",
        text: "Kellerräume und Kellerabteile im Mehrfamilienhaus räumen wir leer, auch wenn der Weg nach oben eng und verwinkelt ist.",
      },
      {
        h3: "Dachboden räumen",
        text: "Alte Möbel, Kisten und Kartons tragen wir vom Dachboden, auch über steile Treppen. Danach ist der Boden besenrein.",
      },
      {
        h3: "Garage entrümpeln",
        text: "Altreifen, Werkzeug, Gerümpel und alte Regale: Wir räumen die Garage, damit das Auto wieder hineinpasst.",
      },
      {
        h3: "Abstellräume und Schuppen",
        text: "Abstellkammern, Gartenhäuser und Schuppen räumen wir genauso. Ein altes Gartenhaus brechen wir auf Wunsch gleich mit ab.",
      },
      {
        h3: "Was bleibt, entscheiden Sie",
        text: "Sie zeigen uns, was raus soll. Alles andere bleibt stehen. Fotos, Papiere und Wertsachen, die wir finden, legen wir beiseite.",
      },
      {
        h3: "Fachgerechte Entsorgung",
        text: "Alte Farbeimer, Fahrräder, Kartons und Bretter sortieren wir nach Abfallart. Sie müssen nichts zum Wertstoffhof fahren.",
      },
    ],
  },
  occasions: {
    h2: "Wann Sie uns rufen",
    items: [
      { h3: "Wenn es einfach zu viel wird", text: "Über Jahre sammelt sich viel an. Wir räumen es weg, Sie müssen nichts selbst tragen." },
      { h3: "Vor dem Umzug", text: "Was nicht mit in die neue Wohnung soll, holen wir vorher ab." },
      { h3: "Vor dem Hausverkauf", text: "Ein vollgestellter Keller wirkt kleiner, als er ist. Leer zeigt er sich bei der Besichtigung besser." },
      { h3: "Vor dem Dachausbau", text: "Erst räumen wir den Dachboden, dann kann der Ausbau starten. Den Trockenbau übernehmen wir auf Wunsch auch." },
      { h3: "Auf Wunsch der Hausverwaltung", text: "Wenn Kellerabteile oder Gemeinschaftsräume geräumt werden müssen, erledigen wir das zum Termin." },
      { h3: "Im Erbfall", text: "Keller, Dachboden und Garage im Elternhaus räumen wir auch als Teil einer Nachlassauflösung." },
    ],
  },
  checklist: {
    h2: "Was typischerweise raus muss",
    intro: "Wir räumen und entsorgen zum Beispiel:",
    items: [
      "Alte Möbel und Sperrmüll",
      "Kisten, Kartons und Kleinteile",
      "Elektrogeräte",
      "Altreifen und Fahrräder",
      "Werkzeug und Regale",
      "Holz und Altmetall",
      "Gartenmöbel und Gartengeräte",
      "Teppiche und Matratzen",
    ],
  },
  steps: {
    h2: "So läuft die Entrümpelung ab",
    items: [
      { title: "Fotos schicken", text: "Schicken Sie uns Fotos per WhatsApp. Für kleine Räume reicht das oft für ein Angebot." },
      { title: "Festpreis", text: "Sie bekommen ein verbindliches Angebot, Abtransport und Entsorgung inklusive. Bei größeren Mengen sehen wir es uns vorher an." },
      { title: "Termin", text: "Ein einzelnes Kellerabteil ist meist schnell erledigt. Den Termin legen wir so, wie es Ihnen passt." },
      { title: "Räumen und übergeben", text: "Wir tragen alles hinaus, trennen nach Holz, Metall, Elektro und Restmüll und kehren zum Schluss aus." },
    ],
  },
  benefits: {
    h2: "Warum sich das auch für einen Raum lohnt",
    items: [
      { title: "Auch kleine Aufträge", text: "Ein einzelnes Kellerabteil ist uns nicht zu wenig." },
      { title: "Schnelle Termine", text: "Die Räumung klappt oft schon innerhalb weniger Tage." },
      { title: "Wenig Aufwand für Sie", text: "Sie zeigen, was raus soll. Tragen, Sortieren und die Fahrten zu den Annahmestellen erledigen wir." },
    ],
  },
  local: {
    h2: "Entrümpelung in Landsberg, Kaufering und Umgebung",
    paragraphs: [
      "Zuletzt haben wir in Schondorf am Ammersee ein Kellerabteil geräumt und in Untermeitingen einen Dachboden entrümpelt. Die Fotos zeigen wir bei den Referenzen unter Entrümpelung.",
      "Kellerabteil in Kaufering, Dachboden am Ammersee oder Doppelgarage in Buchloe: Schicken Sie uns Fotos, wir melden uns mit einem Preis.",
    ],
  },
  faqs: [
    {
      q: "Lohnt sich das auch für ein einzelnes Kellerabteil?",
      a: "Ja. Kleine Aufträge nehmen wir gern. Für ein Kellerabteil reichen oft Fotos für ein Angebot.",
    },
    {
      q: "Was kostet es, einen Keller zu entrümpeln?",
      a: `Als Richtwert: ${ab("entruempelung")}, Abtransport und Entsorgung inklusive. Bei Keller und Dachboden zählen die Menge und die Treppe: Ein Abteil direkt am Ausgang ist schneller leer als ein Spitzboden unter dem Dach. Anhand von Fotos bekommen Sie oft schon einen Festpreis.`,
    },
    {
      q: "Muss ich dabei sein?",
      a: "Nein. Wenn klar ist, was raus soll, räumen wir auch allein. Den Schlüssel können Sie uns vorher geben.",
    },
    {
      q: "Brechen Sie auch das alte Gartenhaus ab?",
      a: "Ja. Gartenhäuser und Schuppen räumen wir und brechen sie auf Wunsch ab. Den Bauschutt entsorgen wir mit.",
    },
    {
      q: "Wer entsorgt die Sachen?",
      a: "Wir. Was noch brauchbar ist, legen wir auf Wunsch zur Seite. Alles andere bringen wir getrennt zu den Annahmestellen, die Kosten dafür stecken im Festpreis.",
    },
  ],
};

// Kein eigenständiger Containerdienst: Container gibt es nur bei Entrümpelungen und Entkernungen, die wir selbst ausführen.
export const containerdienst: SubPage = {
  path: "/containerdienst/",
  name: "Container & Entsorgung",
  title: "Container & Entsorgung in Landsberg | J&L Bauprojekte",
  description:
    "Container und Entsorgung inklusive: Bei jeder Entrümpelung und Entkernung in Landsberg am Lech, Augsburg und im Allgäu bestellen wir den passenden Container, befüllen ihn selbst und entsorgen fachgerecht. Im Festpreis enthalten.",
  h1: "Container & Entsorgung bei Entrümpelung und Entkernung",
  intro:
    "Wenn wir entrümpeln oder entkernen, kümmern wir uns auch um den Abfall. Den Container bestellen wir bei Partnern aus der Region, befüllen ihn selbst und lassen alles fachgerecht entsorgen. Das ist im Festpreis enthalten. Container ohne unsere Arbeiten vermieten wir nicht.",
  hero: "abbruch",
  preselect: ["entruempelung", "entkernung"],
  services: {
    h2: "Container für jeden Abfall",
    intro:
      "Welcher Container passt, hängt von Abfallart und Menge ab. Das schätzen wir bei der Besichtigung ein und bestellen die passende Größe.",
    items: [
      {
        h3: "Bauschutt-Container",
        text: "Für Ziegel, Beton, Fliesen, Mörtel und Estrich aus Entkernung, Abbruch und Rückbau. Sauberer Bauschutt ist günstiger zu entsorgen, deshalb trennen wir schon beim Ausbau.",
      },
      {
        h3: "Sperrmüll-Container",
        text: "Für Möbel, Matratzen, Teppiche und Hausrat bei Entrümpelung und Haushaltsauflösung.",
      },
      {
        h3: "Mischabfall-Container",
        text: "Für gemischte Bau- und Gewerbeabfälle, wenn sich nicht alles vor Ort trennen lässt.",
      },
      {
        h3: "Im Festpreis enthalten",
        text: "Container, Abholung und Entsorgung sind Teil unseres Angebots für die Entrümpelung oder Entkernung. Sie bekommen keine zweite Rechnung.",
      },
    ],
  },
  sizes: {
    h2: "Welche Containergröße wir einsetzen",
    intro:
      "Üblich sind Absetzcontainer mit 3, 5, 7 oder 10 m³, für große Mengen Abrollcontainer mit 10 bis 40 m³. Welche Größe wir für Ihr Projekt bestellen, hängt von der Menge ab. Wählen Sie eine Größe, um zu sehen, wofür sie typischerweise reicht.",
    items: [
      { volume: "3 m³", kind: "Absetzcontainer", use: "Keller oder Garage, Bauschutt aus Bad, Fliesen oder Estrich", length: 260, base: 170, height: 100 },
      { volume: "5 m³", kind: "Absetzcontainer", use: "Wohnungsentrümpelung, Bauschutt aus Bad, Fliesen oder Estrich", length: 310, base: 200, height: 120 },
      { volume: "7 m³", kind: "Absetzcontainer", use: "Wohnungsentrümpelung, Haushaltsauflösung (Haus)", length: 360, base: 240, height: 140 },
      { volume: "10 m³", kind: "Absetzcontainer", use: "Haushaltsauflösung (Haus)", length: 390, base: 260, height: 165 },
      { volume: "10–40 m³", kind: "Abrollcontainer", use: "Gewerbeauflösung, große Entkernung", length: 600, height: 150 },
    ],
  },
  occasions: {
    h2: "Bei welchen Arbeiten wir Container stellen",
    items: [
      { h3: "Entkernung", text: "Böden, Fliesen, Putz und Leitungen bis auf den Rohbau. Der Schutt geht direkt in den Container." },
      { h3: "Abbruch und Rückbau", text: "Wände, Treppen oder Kamine kontrolliert zurückbauen und den Schutt gleich abfahren lassen." },
      { h3: "Abriss im Garten", text: "Gartenhaus, Schuppen oder Carport abbrechen, mit Container für Holz und Bauschutt." },
      { h3: "Entrümpelung", text: "Keller, Dachboden, Garage oder die ganze Wohnung räumen, ohne dass Sie zum Wertstoffhof fahren." },
      { h3: "Haushaltsauflösung", text: "Den kompletten Haushalt auflösen und den Sperrmüll auf einmal entsorgen." },
      { h3: "Gewerbeauflösung", text: "Büros, Lager und Ladenflächen räumen, bei großen Mengen mit Abrollcontainer." },
    ],
  },
  checklist: {
    h2: "Wie wir den Abfall trennen",
    intro: "Die Container befüllen wir selbst und trennen dabei so, wie es die Entsorgung verlangt:",
    items: [
      "Bauschutt: Beton, Ziegel, Fliesen, Steine",
      "Sperrmüll: Möbel, Matratzen, Teppiche",
      "Mischabfall: gemischte Bau- und Gewerbeabfälle",
      "Holz: unbehandelt und behandelt getrennt",
      "Metall: getrennt zur Verwertung",
      "Farben, Lacke, Öle, Batterien: gesondert",
      "Elektroaltgeräte: gesondert",
      "Asbest und alte Mineralwolle: verpackt und gesondert",
    ],
  },
  steps: {
    h2: "Vom Stellen bis zur Abholung",
    items: [
      { title: "Besichtigung", text: "Wir sehen uns Räume und Menge an, vor Ort oder anhand Ihrer Fotos per WhatsApp." },
      { title: "Festpreis", text: "Sie bekommen einen Festpreis für die Arbeiten, Container und Entsorgung inklusive." },
      { title: "Container und Arbeiten", text: "Wir lassen den Container zum Starttermin stellen und befüllen ihn selbst. Steht er auf öffentlichem Grund, klären wir die Genehmigung mit Ihnen." },
      { title: "Abholung und Entsorgung", text: "Der Container wird abgeholt und über zugelassene Anlagen entsorgt. Die Räume übergeben wir besenrein." },
    ],
  },
  benefits: {
    h2: "Warum der Container bei uns mitläuft",
    items: [
      { title: "Von uns befüllt", text: "Wir laden den Container selbst, dicht gepackt und nach Abfallart getrennt. Das spart Volumen und teure Fehlwürfe." },
      { title: "Die richtige Größe", text: "Weil wir die Menge bei der Besichtigung selbst einschätzen, wird weder zu groß bestellt noch nachbestellt." },
      { title: "Keine Rechnung nach dem Wiegen", text: "Container und Entsorgung stecken im Festpreis, Nachforderungen kommen nicht." },
    ],
  },
  local: {
    h2: "Container und Entsorgung in Landsberg, Augsburg und Umgebung",
    paragraphs: [
      "Container lassen wir von Partnerbetrieben aus der Region stellen, in Landsberg am Lech, Kaufering, Buchloe, der Ammersee-Region, Mindelheim, Augsburg, Schongau und im Allgäu, immer zusammen mit unserer Entrümpelung oder Entkernung.",
      "Bauschutt aus der Entkernung in Kaufering, Sperrmüll aus der Haushaltsauflösung in Augsburg oder Holz vom Schuppen-Abriss im Allgäu: Rufen Sie an, wir besprechen Ihr Projekt.",
    ],
  },
  faqs: [
    {
      q: "Kann ich bei Ihnen nur einen Container mieten?",
      a: "Nein. Container stellen wir nur bei Entrümpelungen und Entkernungen, die wir selbst ausführen. Dann sind Container, Abholung und Entsorgung im Festpreis enthalten.",
    },
    {
      q: "Was kostet der Container?",
      a: `Er steckt im Festpreis für die Entrümpelung oder Entkernung. Wie hoch der Anteil ist, hängt von Größe, Abfallart und Menge ab. Einzeln kostet ein 5-m³-Container Bauschutt ${ab("Container & Entsorgung")}, mit Stellen, Abholen und Entsorgung. Aufschläge im Nachhinein gibt es nicht.`,
    },
    {
      q: "Welche Containergröße wird gebraucht?",
      a: "Für Keller oder Garage reichen meist 3 m³, für eine Wohnung 5 bis 7 m³, für ein ganzes Haus 7 bis 10 m³. Bauschutt ist schwer, dafür nehmen wir kleinere Container mit 3 bis 5 m³. Die passende Größe legen wir bei der Besichtigung fest.",
    },
    {
      q: "Braucht es eine Genehmigung für den Container?",
      a: "Auf Ihrem Grundstück nicht. Auf öffentlichem Grund braucht es meist eine Erlaubnis der Gemeinde. Wir sagen Ihnen, was in Ihrem Fall zu tun ist.",
    },
    {
      q: "Was passiert mit Asbest und alter Mineralwolle?",
      a: "Beides kommt nicht in den Bauschutt-Container. Asbest bauen wir mit Sachkunde nach TRGS 519 aus, alte Mineralwolle nach den Vorgaben der TRGS 521. Wir verpacken beides staubdicht und geben es getrennt bei zugelassenen Annahmestellen ab.",
    },
  ],
};

export const wanddurchbruch: SubPage = {
  path: "/wanddurchbruch/",
  referenzen: "/referenzen/entkernung/",
  name: "Wanddurchbruch & Stahlträger",
  title: "Wanddurchbruch & Stahlträger in Landsberg | J&L Bauprojekte",
  description:
    "Wanddurchbruch in Landsberg am Lech, Augsburg und im Allgäu: tragende Wand entfernen mit Statiker, Stahlträger und Sturz einbauen, Grundriss im Altbau ändern. Staubarm, Entsorgung des Bauschutts inklusive.",
  h1: "Wanddurchbruch in Landsberg am Lech: tragende Wände öffnen, Stahlträger einbauen",
  intro:
    "Offene Küche, größeres Wohnzimmer, neue Tür: Mit einem Wanddurchbruch ändern Sie den Grundriss. Nichttragende Wände öffnen wir direkt. Tragende Wände nur mit Statik, also mit Stahlträger oder Sturz. Wir arbeiten staubarm und fahren den Bauschutt ab.",
  hero: "entkernung",
  preselect: ["abbruch"],
  services: {
    h2: "Unsere Leistungen rund um den Wanddurchbruch",
    intro:
      "Neuer Türdurchgang oder kompletter Umbau des Grundrisses: Alles hängt davon ab, ob die Wand trägt.",
    items: [
      {
        h3: "Nichttragende Wand entfernen",
        text: "Leichte Trennwände und nichttragende Mauern brechen wir ab oder öffnen sie für einen Durchgang. Sauber geschnitten, die Kanten vorbereitet für Putz und Zarge.",
      },
      {
        h3: "Tragende Wand entfernen",
        text: "Tragende Wände öffnen wir nur nach der Berechnung eines Statikers. Er legt fest, wie die Last abgefangen wird. Erst dann stützen wir ab und brechen durch.",
      },
      {
        h3: "Stahlträger einbauen",
        text: "Bei größeren Öffnungen in tragenden Wänden übernimmt ein Stahlträger die Last. Wir sichern die Decke ab, setzen den Träger nach Vorgabe der Statik und mauern die Auflager.",
      },
      {
        h3: "Sturz einbauen",
        text: "Über Tür- und Fensteröffnungen setzen wir einen Sturz, passend zur Wand und zur Breite der Öffnung.",
      },
      {
        h3: "Staubschutz",
        text: "Wir schotten den Arbeitsbereich mit Staubschutzwänden ab, decken Böden ab und saugen direkt ab. Im Rest des Hauses können Sie weiter wohnen.",
      },
      {
        h3: "Bauschutt abtransportieren",
        text: "Den Bauschutt fahren wir ab und entsorgen ihn fachgerecht. Sie bekommen die Räume besenrein zurück.",
      },
    ],
  },
  occasions: {
    h2: "Wann sich ein Wanddurchbruch lohnt",
    items: [
      { h3: "Offene Küche", text: "Küche und Wohnzimmer verbinden. Das ist der häufigste Wunsch bei der Altbausanierung." },
      { h3: "Größere Räume", text: "Zwei kleine Zimmer zu einem großen zusammenlegen." },
      { h3: "Neue Türöffnung", text: "Einen zusätzlichen Durchgang schaffen oder eine Tür versetzen." },
      { h3: "Grundrissänderung nach dem Kauf", text: "Einen älteren Grundriss an die eigene Familie anpassen." },
      { h3: "Altbausanierung", text: "Im Zuge der Kernsanierung den Grundriss gleich mit modernisieren." },
      { h3: "Barrierefreiheit", text: "Breitere Durchgänge für Rollstuhl oder Rollator schaffen." },
    ],
  },
  checklist: {
    h2: "Was zu einem Wanddurchbruch gehört",
    intro: "Je nach Wand und Öffnung übernehmen wir:",
    items: [
      "Prüfung, ob die Wand trägt",
      "Abstimmung mit dem Statiker",
      "Abstützen der Decke",
      "Einbau von Stahlträger oder Sturz",
      "Statischer Abbruch der Öffnung",
      "Staubschutzwände und Bodenschutz",
      "Leitungen im Mauerwerk beachten",
      "Abtransport des Bauschutts",
    ],
  },
  steps: {
    h2: "So läuft Ihr Wanddurchbruch ab",
    items: [
      { title: "Besichtigung", text: "Wir sehen uns Wand, Decke und Leitungen an und klären, ob die Wand trägt." },
      { title: "Statik", text: "Bei tragenden Wänden berechnet ein Statiker die Abfangung, etwa mit Stahlträger oder Sturz." },
      { title: "Festpreis", text: "Mit der Statik steht auch der Festpreis fest, Staubschutz und Entsorgung inklusive." },
      { title: "Durchbruch und Übergabe", text: "Wir sichern ab, brechen durch, setzen den Träger und übergeben besenrein." },
    ],
  },
  benefits: {
    h2: "Sicher durch die Wand",
    items: [
      { title: "Nur mit Statik", text: "Tragende Wände öffnen wir erst, wenn ein Statiker die Abfangung geplant hat." },
      { title: "Sauber", text: "Staubschutz, Bodenschutz und Absaugung, damit der Rest des Hauses bewohnbar bleibt." },
      { title: "Danach geht es weiter", text: "Laibungen, Boden und auf Wunsch der neue Belag im Durchgang, alles mit einem Ansprechpartner." },
    ],
  },
  local: {
    h2: "Wanddurchbruch in Landsberg, Augsburg und Umgebung",
    paragraphs: [
      "Zuletzt haben wir in Hurlach eine Wand entfernt: Erst haben wir die Decke mit Baustützen abgefangen, dann die Wand zurückgebaut. Vorher und nachher sehen Sie das bei den Referenzen.",
      "Altbausanierung mit Durchbruch? Auf Wunsch entkernen wir vorher und verlegen danach den neuen Boden.",
    ],
  },
  faqs: [
    {
      q: "Darf ich eine tragende Wand entfernen?",
      a: "Ja, aber nur mit Statik. Ein Statiker berechnet, wie die Last abgefangen wird. Ob zusätzlich eine Genehmigung nötig ist, klärt er mit Ihnen.",
    },
    {
      q: "Woran erkenne ich, ob eine Wand trägt?",
      a: "Hinweise sind Dicke, Material und Lage der Wand, etwa unter einem Deckenbalken oder unter einer Wand im Stockwerk darüber. Sicher sagt es erst die Prüfung vor Ort.",
    },
    {
      q: "Was kostet ein Wanddurchbruch?",
      a: "Eine Tür in einer nichttragenden Wand ist der einfache Fall. Teurer wird es mit Stahlträger, mit breiter Öffnung oder wenn Leitungen in der Wand liegen. Nach der Besichtigung bekommen Sie einen Festpreis, Staubschutz und Entsorgung inklusive.",
    },
    {
      q: "Wie viel Staub entsteht?",
      a: "Durch Staubschutzwände, Absaugung und Bodenschutz bleibt der Staub weitgehend im Arbeitsbereich.",
    },
    {
      q: "Wie lange dauert ein Wanddurchbruch?",
      a: "Ein einfacher Durchgang in einer nichttragenden Wand ist oft an einem Tag erledigt. Mit Stahlträger dauert es länger. Den Zeitplan bekommen Sie mit dem Angebot.",
    },
  ],
};

export const demontage: SubPage = {
  path: "/demontage-einbauten/",
  name: "Demontage von Einbauten",
  title: "Demontage von Einbauten in Landsberg | J&L Bauprojekte",
  description:
    "Küche, Einbauschränke, Türen, Heizkörper und Sanitärobjekte abbauen lassen in Landsberg am Lech, Augsburg, am Ammersee und im Allgäu. Abtransport und Entsorgung inklusive, Festpreis nach Besichtigung.",
  h1: "Demontage von Einbauten in Landsberg am Lech: Küche, Türen, Schränke und mehr",
  intro:
    "Bevor umgebaut oder renoviert wird, muss das Alte raus. Wir bauen Küchen, Einbauschränke, Türen und Zargen, Heizkörper und Sanitärobjekte ab und fahren alles weg. Was Sie wiederverwenden möchten, bauen wir vorsichtig aus.",
  hero: "entkernung",
  preselect: ["rueckbau"],
  services: {
    h2: "Was wir abbauen",
    intro:
      "Ob ein einzelner Raum oder das ganze Haus: Wir demontieren, tragen raus und entsorgen, mit einem Ansprechpartner und einem Festpreis.",
    items: [
      {
        h3: "Küchen und Küchenzeilen",
        text: "Oberschränke, Unterschränke und Arbeitsplatte bauen wir ab. Herd, Kühlschrank und Spülmaschine geben wir getrennt als Elektroaltgeräte zur Entsorgung.",
      },
      {
        h3: "Einbauschränke und Möbel",
        text: "Einbauschränke, Regale und Möbel bauen wir auseinander und tragen sie aus dem Haus.",
      },
      {
        h3: "Türen und Zargen",
        text: "Innentüren bauen wir samt Zargen aus, zum Beispiel wenn neue Türen kommen oder ein Durchgang breiter werden soll.",
      },
      {
        h3: "Heizkörper und Sanitärobjekte",
        text: "Heizkörper, Waschbecken, WC, Dusche und Badewanne bauen wir aus, damit Installateur und Fliesenleger direkt anfangen können.",
      },
      {
        h3: "Vorsichtig ausbauen",
        text: "Was Sie behalten, verkaufen oder woanders einbauen möchten, bauen wir vorsichtig aus und stellen es für Sie zur Seite.",
      },
      {
        h3: "Büro, Praxis und Werkstatt",
        text: "Regalanlagen, Werkbänke, Einbauküchen und Trennwände in Gewerbeflächen bauen wir genauso ab, auf Wunsch zum Übergabetermin.",
        link: { href: "/gewerbeaufloesung/", label: "Alles zur Gewerbeauflösung" },
      },
    ],
  },
  occasions: {
    h2: "Wann eine Demontage ansteht",
    items: [
      { h3: "Neue Küche", text: "Die alte Küche kommt raus, damit der Küchenbauer am vereinbarten Tag aufbauen kann." },
      { h3: "Badsanierung", text: "Sanitärobjekte und Heizkörper raus, danach können Fliesen und Leitungen erneuert werden." },
      { h3: "Mieterwechsel", text: "Alte Einbauten raus, damit die Wohnung schnell wieder vermietet werden kann." },
      { h3: "Nach dem Kauf", text: "Bevor Sie einziehen, bauen wir aus, was nicht zu Ihren Plänen passt." },
      { h3: "Vor dem Umbau", text: "Türen, Schränke und Verkleidungen weg, damit die Handwerker freie Räume vorfinden." },
      { h3: "Auszug aus Gewerbeflächen", text: "Einbauten raus, Fläche besenrein, pünktlich zum Mietende." },
    ],
  },
  checklist: {
    h2: "Was wir typischerweise demontieren",
    intro: "Wir bauen ab, tragen raus und entsorgen zum Beispiel:",
    items: [
      "Einbauküchen und Küchenzeilen",
      "Einbauschränke und Regale",
      "Innentüren und Zargen",
      "Heizkörper",
      "Waschbecken, WC, Dusche und Badewanne",
      "Möbel",
      "Regalanlagen und Werkbänke",
      "Trennwände in Gewerbeflächen",
    ],
  },
  steps: {
    h2: "So läuft die Demontage ab",
    items: [
      { title: "Anfrage", text: "Schicken Sie uns Fotos von Küche, Bad oder Einbauschränken und sagen Sie, bis wann alles raus sein muss." },
      { title: "Besichtigung", text: "Wir sehen uns die Einbauten an und klären, was entsorgt und was vorsichtig ausgebaut wird." },
      { title: "Festpreis", text: "Sie bekommen einen Festpreis. Teile, die Sie behalten oder verkaufen wollen, stehen extra im Angebot." },
      { title: "Demontage und Übergabe", text: "Wir bauen ab, tragen alles hinaus und übergeben leere Räume, bereit für Fliesenleger, Installateur oder Küchenbauer." },
    ],
  },
  benefits: {
    h2: "Was beim Abbau zählt",
    items: [
      { title: "Raustragen inklusive", text: "Schwere Küchenzeilen, Badewannen oder Heizkörper aus dem dritten Stock zu tragen, gehört bei uns dazu." },
      { title: "Vorsichtig, wo nötig", text: "Was weiterverwendet werden soll, bauen wir so aus, dass es heil bleibt." },
      { title: "Danach geht es weiter", text: "Sollen auch Fliesen und Böden raus, machen wir ohne Pause weiter." },
    ],
  },
  local: {
    h2: "Demontage in Landsberg, Augsburg und Umgebung",
    paragraphs: [
      "Küchen, Bäder und Einbauschränke bauen wir in Landsberg am Lech, Kaufering, Buchloe, der Ammersee-Region, Mindelheim, Augsburg, Schongau und im Allgäu ab, oft als ersten Schritt vor einer Kernsanierung oder einem Umbau.",
      "Küche im Reihenhaus in Kaufering, Bad im Altbau in Landsberg oder Praxis in Augsburg: Wir bauen ab und übergeben besenrein.",
    ],
  },
  faqs: [
    {
      q: "Was kostet die Demontage einer Küche?",
      a: "Bei einer Küche zählen Länge, Hochschränke und Geräte, und ob Arbeitsplatte und Fliesenspiegel mit raus sollen. Fotos von der Küche reichen oft für einen Festpreis.",
    },
    {
      q: "Können Sie Teile so ausbauen, dass ich sie wiederverwenden kann?",
      a: "Ja. Sagen Sie uns vorher, was bleiben soll. Diese Teile bauen wir vorsichtig aus und stellen sie zur Seite.",
    },
    {
      q: "Übernehmen Sie auch einzelne Räume?",
      a: "Ja. Ob nur die Küche oder das ganze Haus: Wir richten uns nach Ihrem Vorhaben.",
    },
    {
      q: "Wer kümmert sich um die Entsorgung?",
      a: "Wir. Alte Küchen, Türen und Sanitärobjekte trennen wir nach Holz, Metall, Keramik und Restmüll und bringen sie zu den passenden Annahmestellen. Das ist im Festpreis enthalten.",
    },
    {
      q: "Was passiert nach der Demontage?",
      a: "Auf Wunsch machen wir weiter: Fliesen und Böden raus, Wände zurückbauen oder renovieren mit Trockenbau und neuem Boden.",
    },
  ],
};

export const bodenEntfernen: SubPage = {
  path: "/fliesen-boden-entfernen/",
  name: "Fliesen und Boden entfernen",
  title: "Fliesen & Boden entfernen in Landsberg | J&L Bauprojekte",
  description:
    "Fliesen, Estrich, Parkett, Laminat, Teppich und PVC entfernen lassen in Landsberg am Lech, Augsburg, am Ammersee und im Allgäu. Mit Kleber- und Spachtelresten, Entsorgung inklusive, Festpreis nach Besichtigung.",
  h1: "Fliesen und Boden entfernen in Landsberg am Lech",
  intro:
    "Alte Fliesen, Estrich oder Bodenbeläge müssen raus, bevor Neues kommt. Wir brechen sie ab, entfernen Kleber- und Spachtelreste und entsorgen den Schutt. Danach ist der Untergrund bereit für neuen Estrich, eine Fußbodenheizung oder den neuen Belag.",
  hero: "entkernung",
  preselect: ["entkernung"],
  services: {
    h2: "Was wir entfernen",
    intro:
      "Ob ein Bad oder die ganze Wohnung: Wir nehmen den alten Boden heraus und hinterlassen einen sauberen Untergrund für die nächsten Handwerker.",
    items: [
      {
        h3: "Fliesen an Wand und Boden",
        text: "In Bad, Küche und Flur schlagen wir alte Fliesen ab, an der Wand genauso wie am Boden, samt Kleber.",
      },
      {
        h3: "Estrich und Trittschalldämmung",
        text: "Soll der Bodenaufbau komplett neu werden, entfernen wir Estrich und Trittschalldämmung, bis der Rohbau frei liegt.",
      },
      {
        h3: "Parkett und Laminat",
        text: "Parkett und Laminat nehmen wir auf und entfernen die Reste, damit der neue Belag auf glattem Untergrund liegt.",
      },
      {
        h3: "Teppich und PVC",
        text: "Teppich und PVC lösen wir vom Untergrund und entfernen Kleber- und Spachtelreste.",
      },
      {
        h3: "Vorsicht bei altem Kleber",
        text: "Schwarzer Kleber unter Parkett oder kleine quadratische Bodenplatten können PAK oder Asbest enthalten. Verdachtsstellen sprechen wir bei der Besichtigung an und klären die Schutzmaßnahmen, bevor der alte Boden herauskommt.",
        link: { href: "/schadstoffe/", label: "Alles zur Schadstoffsanierung" },
      },
      {
        h3: "Danach der neue Boden",
        text: "Auf Wunsch verlegen wir anschließend Laminat oder Vinyl, mit Trittschalldämmung, Sockelleisten und Übergangsprofilen.",
        link: { href: "/renovierung/", label: "Alles zur Renovierung" },
      },
    ],
  },
  occasions: {
    h2: "Wann der alte Boden raus muss",
    items: [
      { h3: "Badsanierung", text: "Fliesen an Wand und Boden raus, damit Installateur und Fliesenleger direkt loslegen können." },
      { h3: "Fußbodenheizung", text: "Für eine neue Fußbodenheizung muss oft der alte Aufbau samt Estrich weichen." },
      { h3: "Neuer Bodenbelag", text: "Alter Teppich, PVC oder Laminat raus, bevor der neue Boden verlegt wird." },
      { h3: "Mieterwechsel", text: "Abgenutzte Böden raus, neuer Belag rein, und die Wohnung ist schnell wieder vermietbar." },
      { h3: "Kernsanierung im Altbau", text: "Bei der Entkernung kommt der komplette Bodenaufbau mit raus." },
      { h3: "Nach dem Kauf", text: "Bevor Sie einziehen, kommt raus, was Ihnen nicht gefällt." },
    ],
  },
  checklist: {
    h2: "Was wir entfernen",
    intro: "Typischerweise entfernen und entsorgen wir:",
    items: [
      "Wandfliesen und Bodenfliesen",
      "Fliesenkleber und Mörtelreste",
      "Estrich",
      "Trittschalldämmung",
      "Parkett und Laminat",
      "Teppich",
      "PVC-Beläge",
      "Kleber- und Spachtelreste",
    ],
  },
  steps: {
    h2: "Vom alten Belag zum freien Untergrund",
    items: [
      { title: "Anfrage", text: "Nennen Sie uns Räume und ungefähre Quadratmeter. Ein Foto vom Belag hilft, noch besser eines von einer Kante, an der man den Aufbau sieht." },
      { title: "Besichtigung", text: "Wir sehen uns Belag, Aufbau und Untergrund an und sprechen verdächtige Materialien an." },
      { title: "Festpreis", text: "Im Angebot steht, ob nur der Belag oder auch Estrich und Dämmung rauskommen, mit Festpreis und Termin." },
      { title: "Ausbau und Übergabe", text: "Wir brechen Belag und Aufbau ab, entfernen Kleberreste und entsorgen den Schutt. Zurück bleibt ein Untergrund, auf dem es weitergehen kann." },
    ],
  },
  benefits: {
    h2: "Was beim Bodenabbruch zählt",
    items: [
      { title: "Raus und neu aus einer Hand", text: "Alten Boden entfernen und neuen verlegen, mit einem Ansprechpartner." },
      { title: "Sachkunde bei Schadstoffen", text: "Asbesthaltige Beläge und Kleber bauen wir mit Sachkunde nach TRGS 519 aus." },
      { title: "Bis zum richtigen Untergrund", text: "Wir nehmen so viel raus, wie der neue Aufbau braucht, und nicht mehr." },
    ],
  },
  local: {
    h2: "Fliesen und Böden entfernen in Landsberg und Umgebung",
    paragraphs: [
      "Böden nehmen wir in Landsberg am Lech, Kaufering, Buchloe, der Ammersee-Region, Mindelheim, Augsburg, Schongau und im Allgäu heraus, vom einzelnen Bad bis zur ganzen Etage.",
      "Bad in Kaufering, Altbauwohnung in Landsberg oder Einfamilienhaus am Ammersee: Wir nehmen den alten Boden raus und bereiten den Untergrund für das Neue vor.",
    ],
  },
  faqs: [
    {
      q: "Was kostet es, Fliesen oder einen Boden entfernen zu lassen?",
      a: "Fliesen auf Estrich machen mehr Arbeit als Teppich auf Spanplatte, und mit Estrich und Dämmung wird die Schuttmenge schnell groß. Nach der Besichtigung oder anhand von Fotos bekommen Sie einen Festpreis.",
    },
    {
      q: "Muss der Estrich mit raus?",
      a: "Das klären wir bei der Besichtigung. Ist er in Ordnung, entfernen wir nur den Belag. Soll der Aufbau neu werden, etwa für eine Fußbodenheizung, kommt er mit raus.",
    },
    {
      q: "Was ist, wenn im alten Boden Asbest steckt?",
      a: "Verdächtig sind quadratische Floor-Flex-Platten, Cushion-Vinyl und schwarzer Kleber in Häusern, die vor 1993 gebaut oder modernisiert wurden. Bestätigt sich der Verdacht, bauen wir mit Sachkunde nach TRGS 519 aus und entsorgen mit Nachweis.",
    },
    {
      q: "Verlegen Sie danach auch den neuen Boden?",
      a: "Ja, Laminat und Vinyl verlegen wir selbst, oft direkt im Anschluss. So liegt der Untergrund nicht lange offen.",
    },
    {
      q: "Wer entsorgt den Schutt?",
      a: "Wir. Bauschutt ist schwer, deshalb bestellen wir dafür eher kleine Container. Abtransport und Entsorgung sind im Festpreis enthalten.",
    },
  ],
};

export const rueckbau: SubPage = {
  path: "/rueckbau-innenausbau/",
  referenzen: "/referenzen/entkernung/",
  name: "Rückbau von Innenausbau",
  title: "Rückbau von Innenausbau in Landsberg | J&L Bauprojekte",
  description:
    "Trockenbauwände, abgehängte Decken, Verkleidungen, Putz und nichttragende Wände zurückbauen in Landsberg am Lech, Augsburg, am Ammersee und im Allgäu. Schritt für Schritt, Entsorgung inklusive, Festpreis nach Besichtigung.",
  h1: "Rückbau von Innenausbau in Landsberg am Lech: Wände, Decken, Verkleidungen",
  intro:
    "Nicht jedes Projekt braucht eine komplette Entkernung. Oft müssen nur einzelne Bauteile weg, etwa eine Trockenbauwand, eine abgehängte Decke oder alte Verkleidungen. Wir bauen genau das zurück, Schritt für Schritt und ohne den Bestand zu beschädigen.",
  hero: "trockenbau",
  preselect: ["rueckbau"],
  services: {
    h2: "Was wir zurückbauen",
    intro:
      "Wir bauen so viel zurück, wie Ihr Vorhaben braucht, und lassen stehen, was bleiben soll. Danach können Elektriker, Installateur und Trockenbauer sofort anfangen.",
    items: [
      {
        h3: "Trockenbauwände",
        text: "Ständerwände aus Gipskarton bauen wir samt Unterkonstruktion und Dämmung zurück, zum Beispiel für eine neue Raumaufteilung.",
      },
      {
        h3: "Abgehängte Decken",
        text: "Abgehängte Decken nehmen wir ab, damit die alte Decke wieder frei liegt oder neue Leitungen verlegt werden können.",
      },
      {
        h3: "Verkleidungen an Wand und Decke",
        text: "Alte Verkleidungen an Wänden und Decken bauen wir ab und entsorgen sie getrennt nach Material.",
      },
      {
        h3: "Tapeten und Putz",
        text: "Tapeten und alten Putz entfernen wir, wenn die Wände neu aufgebaut oder gespachtelt werden sollen.",
      },
      {
        h3: "Nichttragende Innenwände",
        text: "Gemauerte Innenwände ohne tragende Funktion brechen wir ab. Ob eine Wand trägt, klären wir vorher, bei tragenden Wänden mit einem Statiker.",
        link: { href: "/wanddurchbruch/", label: "Alles zum Wanddurchbruch" },
      },
      {
        h3: "Einzelne Bauteile",
        text: "Auch einzelne Bauteile wie eine Treppe oder einen Kamin bauen wir zurück, wenn sie dem Umbau im Weg sind.",
      },
    ],
  },
  occasions: {
    h2: "Wann sich ein Rückbau lohnt",
    items: [
      { h3: "Neue Raumaufteilung", text: "Aus zwei kleinen Zimmern wird ein großes: Die Trennwand kommt raus, bei tragenden Wänden mit Statiker." },
      { h3: "Vor den Handwerkern", text: "Verkleidungen und Vorsatzschalen kommen ab, damit neue Leitungen verlegt werden können." },
      { h3: "Mieterwechsel", text: "Einbauten des Vormieters zurückbauen, damit die Fläche wieder vermietbar ist." },
      { h3: "Umbau von Gewerbeflächen", text: "Trennwände und Decken raus, damit die Fläche neu geplant werden kann." },
      { h3: "Teilsanierung", text: "Nur ein Raum oder ein Stockwerk wird erneuert, der Rest bleibt unberührt." },
      { h3: "Nach dem Kauf", text: "Die abgehängte Decke aus den 80ern oder die Holzverkleidung im Flur müssen nicht bleiben." },
    ],
  },
  checklist: {
    h2: "Was wir typischerweise zurückbauen",
    intro: "Je nach Vorhaben bauen wir aus:",
    items: [
      "Trockenbauwände",
      "Abgehängte Decken",
      "Wand- und Deckenverkleidungen",
      "Tapeten",
      "Putz",
      "Nichttragende Innenwände",
      "Dämmung in Wänden und Decken",
      "Treppen und Kamine",
    ],
  },
  steps: {
    h2: "So läuft der Rückbau ab",
    items: [
      { title: "Anfrage", text: "Markieren Sie auf einem Foto oder Grundriss, was weg soll und was stehen bleibt." },
      { title: "Besichtigung", text: "Wir sehen uns die Bauteile an, klären die Statik und sprechen verdächtige Materialien an." },
      { title: "Festpreis", text: "Das Angebot listet jedes Bauteil, das zurückgebaut wird, mit Festpreis und Termin. Was stehen bleibt, steht auch drin." },
      { title: "Rückbau und Übergabe", text: "Wir bauen Bauteil für Bauteil zurück, schützen angrenzende Wände und Böden und übergeben besenrein." },
    ],
  },
  benefits: {
    h2: "Worauf es beim Rückbau ankommt",
    items: [
      { title: "Schritt für Schritt", text: "Wir bauen kontrolliert zurück, damit der Bestand keinen Schaden nimmt." },
      { title: "Danach neu aufbauen", text: "Wo eine alte Wand rauskam, stellen wir auf Wunsch eine neue im Trockenbau." },
      { title: "Weg frei für die Gewerke", text: "Elektriker und Installateur finden offene Wände und Decken vor, wenn sie kommen." },
    ],
  },
  local: {
    h2: "Rückbau in Landsberg, Augsburg und Umgebung",
    paragraphs: [
      "In Türkheim haben wir zuletzt Putz und Schilfrohrmatten von einer alten Holzbalkendecke zurückgebaut, die Fotos stehen bei den Referenzen unter Entkernung.",
      "Altbauwohnung in Landsberg, Büro in Augsburg oder Einfamilienhaus im Allgäu: Wir bauen zurück, was weg muss, und übergeben besenrein.",
    ],
  },
  faqs: [
    {
      q: "Was ist der Unterschied zur Entkernung?",
      a: "Nach einer Entkernung steht nur noch der Rohbau. Beim Rückbau bestimmen Sie, was geht, etwa eine Wand, eine abgehängte Decke oder eine Treppe. Der Rest bleibt unberührt.",
    },
    {
      q: "Woher wissen Sie, ob eine Wand trägt?",
      a: "Das klären wir bei der Besichtigung. Bei tragenden Wänden arbeiten wir mit einem Statiker, der festlegt, wie die Last abgefangen wird.",
    },
    {
      q: "Was ist mit alter Mineralwolle in Wänden und Decken?",
      a: "Mineralwolle, die vor 1996 hergestellt wurde, gilt als krebsverdächtig. Für den Ausbau gilt die TRGS 521: Wir arbeiten staubarm, mit Schutzausrüstung, und verpacken die Wolle direkt in reißfeste Säcke. Wieder einbauen darf man sie nicht.",
    },
    {
      q: "Was kostet ein Rückbau?",
      a: `Als Richtwert: ${ab("rueckbau")} für Innenausbau wie Decken, Verkleidungen und Trockenbau. Den Preis bestimmen Bauteil und Material, also Gipskarton oder Mauerwerk, und ob etwas abgefangen werden muss. Nach der Besichtigung bekommen Sie einen Festpreis.`,
    },
    {
      q: "Bauen Sie danach auch neu auf?",
      a: "Ja. Neue Wände und Decken im Trockenbau und neue Böden übernehmen wir auf Wunsch gleich mit.",
    },
  ],
};

export const abbrucharbeiten: SubPage = {
  path: "/kleinere-abbrucharbeiten/",
  referenzen: "/referenzen/",
  name: "Kleinere Abbrucharbeiten",
  title: "Gartenhaus & Schuppen abreißen Landsberg | J&L Bauprojekte",
  description:
    "Gartenhaus abreißen, Schuppen abbrechen, kleine Nebengebäude und einzelne Wände abbrechen in Landsberg am Lech, Augsburg, am Ammersee und im Allgäu. Bauschutt entsorgen wir mit, Festpreis nach Besichtigung.",
  h1: "Kleinere Abbrucharbeiten in Landsberg am Lech: Gartenhaus, Schuppen, Nebengebäude",
  intro:
    "Das alte Gartenhaus, ein baufälliger Schuppen oder eine einzelne Wand: Wir brechen kleinere Gebäude und Bauteile ab und entsorgen den Bauschutt. Komplette Hausabrisse übernehmen wir nicht.",
  hero: "abbruch",
  preselect: ["abbruch"],
  services: {
    h2: "Was wir abbrechen",
    intro:
      "Kleine Abbrüche erledigen wir mit einem Team, vom Ausräumen bis zum letzten Schuttsack. Sie haben einen Ansprechpartner und einen Festpreis.",
    items: [
      {
        h3: "Gartenhäuser",
        text: "Gartenhäuser räumen wir aus, brechen sie ab und fahren alles weg. Danach ist der Platz frei für Neues.",
      },
      {
        h3: "Schuppen",
        text: "Baufällige oder überflüssige Schuppen brechen wir ab, den Inhalt räumen wir auf Wunsch vorher mit.",
        link: { href: "/keller-dachboden-garage-entruempeln/", label: "Alles zu Keller, Dachboden & Garage" },
      },
      {
        h3: "Kleine Nebengebäude",
        text: "Kleine Nebengebäude auf dem Grundstück brechen wir ab. Was dafür vorher zu klären ist, besprechen wir bei der Besichtigung.",
      },
      {
        h3: "Einzelne Wände",
        text: "Einzelne Wände brechen wir ab und entsorgen den Schutt. Bei tragenden Wänden arbeiten wir mit einem Statiker.",
        link: { href: "/wanddurchbruch/", label: "Alles zum Wanddurchbruch" },
      },
      {
        h3: "Dächer aus Asbestzement",
        text: "Viele alte Schuppen und Gartenhäuser haben Dachplatten aus Asbestzement (Eternit). Diese Platten bauen wir mit Sachkunde nach TRGS 519 aus und entsorgen sie mit Nachweis.",
        link: { href: "/schadstoffe/", label: "Alles zur Schadstoffsanierung" },
      },
      {
        h3: "Bauschutt und Entsorgung",
        text: "Holz, Metall, Bauschutt und Restmüll trennen wir und entsorgen sie fachgerecht. Den Container organisieren wir.",
        link: { href: "/containerdienst/", label: "Alles zu Container & Entsorgung" },
      },
    ],
  },
  occasions: {
    h2: "Wann ein kleiner Abbruch ansteht",
    items: [
      { h3: "Garten neu gestalten", text: "Das alte Gartenhaus muss weg, damit Platz für Neues ist." },
      { h3: "Baufällige Gebäude", text: "Morsches Holz, undichtes Dach: Bevor etwas einstürzt, brechen wir es kontrolliert ab." },
      { h3: "Vor dem Hausverkauf", text: "Ein aufgeräumtes Grundstück ohne baufällige Schuppen verkauft sich leichter." },
      { h3: "Anbau oder Neubau", text: "Ein altes Nebengebäude steht im Weg? Wir machen den Platz frei." },
      { h3: "Im Erbfall", text: "Wir räumen Haus und Garten und brechen auf Wunsch auch alte Nebengebäude ab." },
      { h3: "Bei Asbestverdacht", text: "Graue Faserzementplatten auf dem Dach bauen wir mit Sachkunde aus." },
    ],
  },
  checklist: {
    h2: "Was wir abbrechen und entsorgen",
    intro: "Typischerweise übernehmen wir:",
    items: [
      "Gartenhäuser aus Holz",
      "Schuppen",
      "Kleine Nebengebäude",
      "Einzelne Wände",
      "Dachplatten aus Asbestzement",
      "Inhalt von Gartenhaus und Schuppen",
      "Holz und Altmetall",
      "Bauschutt",
    ],
  },
  steps: {
    h2: "So läuft der Abbruch ab",
    items: [
      { title: "Anfrage", text: "Sie sagen uns, was weg soll. Am besten mit Fotos per WhatsApp." },
      { title: "Besichtigung", text: "Wir sehen uns Gebäude, Material und Zufahrt an und sprechen verdächtige Baustoffe an." },
      { title: "Festpreis", text: "Sie bekommen einen Festpreis für Abbruch und Entsorgung, bei einem Eternit-Dach mit dem Asbestausbau." },
      { title: "Abbruch und Übergabe", text: "Wir brechen ab, trennen Holz, Metall, Dachpappe und Mauerwerk und hinterlassen eine geräumte Fläche." },
    ],
  },
  benefits: {
    h2: "Was beim Abbruch für uns spricht",
    items: [
      { title: "Inhalt und Hülle zusammen", text: "Wir räumen das Gartenhaus aus und brechen es danach ab. Sie müssen vorher nichts rausholen." },
      { title: "Sachkunde nach TRGS 519", text: "Eternit-Platten und andere asbesthaltige Bauteile bauen wir vorschriftsgemäß aus." },
      { title: "Platz für Neues", text: "Wir hinterlassen eine geräumte Fläche, auf der Rasen, Beet oder ein neues Gartenhaus folgen kann." },
    ],
  },
  local: {
    h2: "Kleinere Abbrucharbeiten in Landsberg und Umgebung",
    paragraphs: [
      "Zuletzt haben wir in Windach einen Holz-Carport abgebaut und in Dießen am Ammersee alte Faserzement-Wellplatten von einem Dach geholt. Beide Projekte zeigen wir bei den Referenzen. Kleinere Abbrucharbeiten übernehmen wir in Landsberg am Lech, Kaufering, Buchloe, der Ammersee-Region, Mindelheim, Augsburg, Schongau und im Allgäu.",
      "Gartenhaus in Kaufering, Schuppen am Ammersee oder Nebengebäude im Allgäu: Schicken Sie uns Fotos, wir melden uns mit einem Preis.",
    ],
  },
  faqs: [
    {
      q: "Reißen Sie auch ganze Häuser ab?",
      a: "Nein. Wir übernehmen kleinere Abbrucharbeiten wie Gartenhäuser, Schuppen, Nebengebäude und einzelne Wände. Komplette Hausabrisse führen wir nicht aus.",
    },
    {
      q: "Brauche ich für den Abbruch eine Genehmigung?",
      a: "Für ein freistehendes Gartenhaus meist nicht: Die Bayerische Bauordnung erlaubt den Abbruch niedriger freistehender Gebäude ohne Verfahren. Ist das Gebäude höher oder angebaut, muss der Abbruch einen Monat vorher bei Gemeinde und Bauaufsicht angezeigt werden. Das klären wir bei der Besichtigung.",
    },
    {
      q: "Was passiert mit einem Dach aus Eternit?",
      a: "Asbestzementplatten bauen wir mit Sachkunde nach TRGS 519 aus und entsorgen sie mit Nachweis. Nicht zerbrechen und nicht selbst abbauen, denn dabei werden Fasern frei.",
    },
    {
      q: "Räumen Sie das Gartenhaus vorher aus?",
      a: "Ja. Den Inhalt von Gartenhaus oder Schuppen räumen wir auf Wunsch mit und entsorgen ihn.",
    },
    {
      q: "Was kostet der Abriss eines Gartenhauses?",
      a: "Ein Holzgartenhaus ist schnell zerlegt. Gemauerte Schuppen oder ein Dach aus Eternit machen mehr Arbeit und kosten in der Entsorgung mehr. Fotos per WhatsApp reichen oft für einen Festpreis.",
    },
  ],
};
