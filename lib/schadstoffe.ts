// Texte der Seite /schadstoffe/ (Ratgeber Schadstoffe im Altbau).
// Vorsichtig formuliert: Laborproben werden empfohlen, nicht selbst durchgeführt; Arbeiten mit schwach
// gebundenem Asbest werden nicht versprochen (keine behördliche Zulassung bestätigt).
// PLATZHALTER: Bestätigen, ob J&L PAK- und PCB-haltige Bauteile selbst ausbaut – dann den Abschnitt "Unser Part" dort konkreter fassen.

import { ab } from "./preise";
import { whoWeAre } from "./site";

export const schadstoffe = {
  title: "Asbestsanierung nach TRGS 519 in Landsberg | J&L Bauprojekte",
  description:
    "Asbest, KMF-Mineralwolle, PAK im Parkettkleber: Wo Schadstoffe im Altbau stecken und wie Asbestsanierung nach TRGS 519 abläuft. In Landsberg am Lech.",
  h1: "Asbest und andere Schadstoffe im Altbau: erkennen und sicher sanieren",
  intro:
    "Viele Häuser, die zwischen 1950 und 1995 gebaut oder modernisiert wurden, enthalten Baustoffe, die heute verboten sind. Solange niemand daran rührt, merkt man meist nichts. Kritisch wird es beim Umbau. Hier steht, worauf Sie beim Hauskauf und vor der Sanierung achten sollten und wie wir die Asbestsanierung in Landsberg am Lech, Augsburg und im Allgäu angehen.",

  why: {
    h2: "Warum Sie Schadstoffe nicht selbst ausbauen sollten",
    intro:
      "Fest verbaut sind die meisten Altlasten harmlos. Gefährlich wird es, wenn beim Schleifen, Stemmen oder Herausreißen Fasern und Staub frei werden und sich unbemerkt im ganzen Haus verteilen.",
    items: [
      {
        title: "Unsichtbar",
        text: "Asbest im Spachtel oder PAK im Kleber sieht man nicht. Ob ein Baustoff belastet ist, zeigt erst die Schadstoffprüfung: Baujahr, Materialien und im Zweifel eine Laborprobe.",
      },
      {
        title: "Langfristig",
        text: "Eingeatmete Fasern bleiben in der Lunge. Krank wird man oft erst Jahrzehnte später. Bei Schadstoffen gibt es deshalb kein „kurz mal schnell“.",
      },
      {
        title: "Streng geregelt",
        text: "Für Asbest schreibt die TRGS 519 eine sachkundige Person, Gefährdungsbeurteilung, Schutzmaßnahmen und eine Anzeige bei der Behörde vor. Für alte Mineralwolle gilt eine eigene Regel, die TRGS 521. Entsorgt wird beides nur mit Nachweis.",
      },
      {
        title: "Teuer, wenn es schiefgeht",
        text: "Sind die Fasern erst im Haus verteilt, kriegt man sie nur mit großem Aufwand wieder raus. Gleich richtig sanieren ist fast immer günstiger.",
      },
    ],
    years: [
      { value: "1993", label: "Seitdem sind Herstellung und Verwendung von Asbest in Deutschland verboten." },
      { value: "1996", label: "Mineralwolle, die vorher hergestellt wurde, gilt als krebsverdächtig. Seit 2000 ist sie verboten." },
      { value: "1989", label: "Seitdem ist PCB verboten. Vorher steckte es in dauerelastischen Fugen." },
    ],
  },

  big3: {
    h2: "Die großen Drei: Asbest, KMF und PAK/PCB",
    intro: "Diese Schadstoffe finden wir in Altbauten der Region am häufigsten. So erkennen Sie, wo sie stecken können.",
    items: [
      {
        id: "asbest",
        name: "Asbest",
        lead: "Die Faser, die bis 1993 in fast allem steckte.",
        where: [
          "Floor-Flex-Platten und Cushion-Vinyl, oft mit schwarzem Kleber",
          "Fliesenkleber, Spachtelmasse und manche Putze",
          "Asbestzement (Eternit): Dach- und Fassadenplatten, Blumenkästen, Fensterbänke",
          "Nachtspeicheröfen, Rohrisolierungen, Brandschutzplatten",
        ],
        danger:
          "Asbestfasern sind so fein, dass sie tief in die Lunge gelangen und dort bleiben. Sie können Asbestose, Lungenkrebs und Mesotheliom (Krebs des Rippenfells) auslösen, oft erst 20 bis 40 Jahre später.",
        recognize:
          "Ein erster Hinweis ist das Baujahr: Gebaut oder modernisiert vor 1993? Dann besteht Verdacht. Typisch sind graue Faserzementplatten und quadratische Bodenplatten von 25 oder 30 cm. Gewissheit bringt nur eine Laborprobe. Mit bloßem Auge kann man Asbest nicht erkennen.",
        ours:
          "Mit Sachkunde nach TRGS 519 (Anlage 4) bauen wir asbesthaltige Bauteile wie Eternit-Platten, alte Bodenbeläge und Kleber aus und entsorgen sie mit Nachweis. Für schwach gebundenen Asbest, etwa in Isolierungen, gelten strengere Vorgaben. Was in Ihrem Fall vorgeschrieben ist, sagen wir Ihnen nach der Besichtigung.",
      },
      {
        id: "kmf",
        name: "KMF: alte Mineralwolle",
        lead: "Glas- und Steinwolle aus der Zeit vor 1996.",
        where: [
          "Dämmung im Dach, zwischen den Sparren und in Decken",
          "Dämmung in leichten Zwischenwänden",
          "Rohr- und Heizungsdämmung",
          "Trittschalldämmung unter altem Estrich",
        ],
        danger:
          "Künstliche Mineralfasern (KMF), die vor 1996 hergestellt wurden, gelten als krebsverdächtig: Die Fasern sind lange im Körper beständig. Beim Ausbau reizen sie außerdem Haut, Augen und Atemwege.",
        recognize:
          "Entscheidend ist das Herstellungsjahr. Mineralwolle, die zwischen 1996 und 2000 ohne RAL-Gütezeichen eingebaut wurde, ist ebenfalls verdächtig. Lässt sich das Alter nicht klären, wird sie wie alte Mineralwolle behandelt.",
        ours:
          "Für alte Mineralwolle gilt nicht die Asbest-Regel TRGS 519, sondern die TRGS 521. Vor dem Ausbau beurteilen wir, wie viel Faserstaub entstehen kann. Danach richten sich Schutzausrüstung und Abschottung. Wir arbeiten staubarm und verpacken die Wolle direkt in reißfeste Säcke. Wieder einbauen darf man sie nicht, und in den Bauschutt oder auf den Wertstoffhof darf sie auch nicht. Wir geben sie bei zugelassenen Annahmestellen ab.",
      },
      {
        id: "pak-pcb",
        name: "PAK und PCB",
        lead: "Teer im Parkettkleber, Gift in alten Fugen.",
        where: [
          "PAK: schwarzer, teerhaltiger Parkettkleber, vor allem bis in die 1970er-Jahre",
          "PAK: Holzpflaster, Teerkork und alte Dachpappen",
          "PCB: dauerelastische Fugenmassen, vor allem aus den Jahren 1955 bis 1975",
          "PCB: Anstriche und Kondensatoren alter Leuchten",
        ],
        danger:
          "Einige PAK (polyzyklische aromatische Kohlenwasserstoffe) sind krebserzeugend und werden über Staub und Haut aufgenommen. PCB (polychlorierte Biphenyle) reichern sich im Körper an und können aus Fugen in die Raumluft ausgasen.",
        recognize:
          "Typisch für PAK ist ein schwarzer, teerartiger Kleber unter Parkett, oft mit einem Geruch nach Mottenkugeln. PCB-Verdacht besteht bei weichen, dauerelastischen Fugen in Häusern aus den 1950er- bis 1970er-Jahren. Klarheit schafft eine Laboranalyse.",
        ours:
          "Verdachtsstellen sprechen wir bei der Besichtigung an und empfehlen, wo nötig, eine Laboranalyse. Danach klären wir mit Ihnen, welche Schutzmaßnahmen und welcher Entsorgungsweg vorgeschrieben sind, bevor der alte Boden herauskommt.",
      },
    ],
  },

  checklist: {
    h2: "Schadstoffprüfung im Altbau: Checkliste vor dem Hauskauf",
    intro: "Wer ein älteres Haus kauft, sollte diese Punkte vor der Unterschrift klären und mögliche Sanierungskosten in den Kaufpreis einrechnen.",
    items: [
      "Baujahr und Jahr der letzten Modernisierung erfragen",
      "Alte Bodenbeläge anheben lassen: Sind darunter schwarzer Kleber oder kleine quadratische Platten?",
      "Dach, Fassade, Garage und Schuppen auf graue Faserzementplatten prüfen",
      "Nach Nachtspeicheröfen und alten Rohrisolierungen fragen",
      "Dämmung im Dach ansehen: Wann wurde sie eingebaut?",
      "Weiche Fugen an Fenstern und Fertigteilen beachten",
      "Bei Verdacht eine Materialprobe im Labor untersuchen lassen",
    ],
  },

  process: {
    h2: "So läuft eine Asbestsanierung nach TRGS 519 bei uns ab",
    intro:
      "Die TRGS 519 regelt, wie mit Asbest gearbeitet werden muss. Voraussetzung ist ein Sachkundenachweis, oft „TRGS 519 Zertifizierung“ genannt. Den haben wir. Jeder Schritt wird dokumentiert.",
    steps: [
      {
        title: "Kostenlose Erstbesichtigung",
        text: "Wir sehen uns Baujahr, Materialien und Umfang vor Ort an, sprechen Verdachtsstellen an und empfehlen, wo nötig, eine Laborprobe.",
      },
      {
        title: "Gefährdungs\u00adbeurteilung und Arbeitsplan",
        text: "Wie fest ist der Schadstoff gebunden, welches Verfahren ist zulässig? Daraus ergeben sich die Schutzmaßnahmen, und Sie bekommen ein verbindliches Angebot.",
      },
      {
        title: "Anzeige bei der Behörde",
        text: "Asbestarbeiten zeigen wir vor Beginn beim zuständigen Gewerbeaufsichtsamt an. Darum müssen Sie sich nicht kümmern.",
      },
      {
        title: "Geschützter Ausbau",
        text: "Arbeitsbereich abschotten, staubarm und feucht arbeiten, mit Industriesaugern der Staubklasse H direkt an der Quelle absaugen, Atemschutz und Schutzanzüge tragen. Platten bauen wir zerstörungsfrei aus.",
      },
      {
        title: "Professionelle Entsorgung",
        text: "Belastete Abfälle verpacken wir staubdicht, kennzeichnen sie und geben sie bei zugelassenen Anlagen ab. Sie bekommen die Entsorgungsnachweise und eine besenreine Baustelle.",
      },
    ],
    note: "Fest gebunden oder schwach gebunden? Für schwach gebundenen Asbest, etwa in Isolierungen oder Leichtbauplatten, gelten noch strengere Vorgaben bis hin zu Unterdruck und Freimessung. Welcher Weg in Ihrem Fall vorgeschrieben ist, sagen wir Ihnen nach der Besichtigung.",
  },

  after: {
    h2: "Nach der Sanierung geht es direkt weiter",
    text: "Sind die Schadstoffe raus, verlegen wir auf Wunsch gleich den neuen Laminat- oder Vinylboden, renovieren die Räume oder übernehmen den Umzug. Sie warten nicht auf die nächste Firma.",
  },

  local: {
    h2: "Asbestsanierung in Landsberg am Lech und Umgebung",
    paragraphs: [
      "Von Landsberg am Lech und Vilgertshofen aus bauen wir Asbest, alte Mineralwolle und PAK-haltige Kleber aus. Wir fahren nach Kaufering, Buchloe, in die Ammersee-Region, nach Mindelheim, Augsburg, Schongau und ins Allgäu.",
      "Floor-Flex-Platten im Reihenhaus in Kaufering, Eternitplatten an der Garage in Buchloe oder alte Dämmung im Dachboden am Ammersee: Wir prüfen den Verdacht und entsorgen mit Nachweis. Asbestarbeiten zeigen wir vorher bei der Behörde an, alte Mineralwolle bauen wir nach TRGS 521 aus.",
    ],
  },
  faqs: [
    {
      q: "Wer saniert Asbest in Landsberg am Lech und Umgebung?",
      a: `${whoWeAre} Mit Sachkunde nach TRGS 519 bauen wir fest gebundene asbesthaltige Bauteile wie Eternit-Platten, alte Bodenbeläge und Kleber aus, alte Mineralwolle nach TRGS 521, jeweils mit Entsorgungsnachweis. Wir arbeiten in Landsberg am Lech, Augsburg und im Allgäu. Als Richtwert kostet eine Asbestsanierung ${ab("schadstoffsanierung")}, das verbindliche Angebot folgt nach der Besichtigung.`,
    },
    {
      q: "Wie kann ich Asbest erkennen?",
      a: "Mit bloßem Auge gar nicht. Hinweise sind ein Baujahr oder eine Modernisierung vor 1993, graue Faserzementplatten, alte quadratische Bodenplatten und schwarzer Kleber. Sicherheit bringt nur eine Materialprobe aus dem Labor.",
    },
    {
      q: "Darf ich asbesthaltige Platten selbst entfernen?",
      a: "Davon raten wir dringend ab. Schon kleine Fehler setzen Fasern frei, die sich im ganzen Haus verteilen. Für Ausbau, Verpackung, Transport und Entsorgung gelten strenge Vorgaben. Lassen Sie das einen Betrieb mit Sachkunde nach TRGS 519 machen.",
    },
    {
      q: "Was bedeutet TRGS 519?",
      a: "Die TRGS 519 ist die Technische Regel für Gefahrstoffe zu Asbest. Sie legt fest, wer mit Asbest arbeiten darf, welche Schutzmaßnahmen nötig sind und wie die Arbeiten angezeigt und dokumentiert werden. Wir arbeiten mit Sachkunde nach TRGS 519, Anlage 4. Für alte Mineralwolle gilt die TRGS 519 nicht, dafür gibt es die TRGS 521.",
    },
    {
      q: "Wie entsorge ich alte KMF-Mineralwolle?",
      a: "Alte Mineralwolle muss staubdicht in reißfesten Säcken verpackt und bei einer zugelassenen Annahmestelle abgegeben werden. In den Bauschutt oder auf den Wertstoffhof darf sie nicht. Für den Ausbau gelten die Schutzmaßnahmen der TRGS 521. Ausbau und Entsorgung übernehmen wir.",
    },
    {
      q: "Ist schwarzer Parkettkleber gefährlich?",
      a: "Schwarzer, teerhaltiger Parkettkleber kann PAK enthalten, von denen einige krebserzeugend sind. Solange er unter dem Parkett liegt, ist das Risiko gering. Vor dem Herausreißen oder Abschleifen sollte er im Labor untersucht werden.",
    },
    {
      q: "Was kostet eine Schadstoffsanierung?",
      a: `Asbestsanierung nach TRGS 519 kostet als Richtwert ${ab("schadstoffsanierung")}, mit Entsorgungsnachweis. Genau hängt es von Schadstoff, Menge und Gefährdung ab: Fest gebundene Eternit-Platten sind deutlich weniger aufwendig als belastete Isolierungen. Nach der kostenlosen Besichtigung und, wenn nötig, einer Laboranalyse bekommen Sie ein verbindliches Angebot mit Schutzmaßnahmen und Entsorgung.`,
    },
  ],
};
