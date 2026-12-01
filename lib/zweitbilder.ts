import type { Placeholder } from "@/lib/placeholders";

import z0 from "@/public/images/entkernung-abbruch-rueckbau/zweitbild.jpg";
import z1 from "@/public/images/entruempelung-haushaltsaufloesung/zweitbild.jpg";
import z2 from "@/public/images/renovierung/zweitbild.jpg";
import z3 from "@/public/images/schadstoffe/zweitbild.jpg";
import z4 from "@/public/images/containerdienst/zweitbild.jpg";
import z5 from "@/public/images/demontage-einbauten/zweitbild.jpg";
import z6 from "@/public/images/fliesen-boden-entfernen/zweitbild.jpg";
import z7 from "@/public/images/gewerbeaufloesung/zweitbild.jpg";
import z8 from "@/public/images/keller-dachboden-garage-entruempeln/zweitbild.jpg";
import z9 from "@/public/images/kleinere-abbrucharbeiten/zweitbild.jpg";
import z10 from "@/public/images/messie-wohnung-entruempeln/zweitbild.jpg";
import z11 from "@/public/images/nachlassaufloesung/zweitbild.jpg";
import z12 from "@/public/images/rueckbau-innenausbau/zweitbild.jpg";
import z13 from "@/public/images/wanddurchbruch/zweitbild.jpg";
import z14 from "@/public/images/wohnungsaufloesung/zweitbild.jpg";

// Zweites Foto jeder Leistungsseite, im Abschnitt "… in Landsberg und Umgebung" unter der Überschrift.
// Foto tauschen: public/images/<seite>/zweitbild.jpg ersetzen (quer, 4:3, ca. 2000 px breit) und alt/caption anpassen.
export const zweitbilder: Record<string, Placeholder> = {
  "entkernung-abbruch-rueckbau": { src: z0, alt: "Entkerntes Dachgeschoss mit freigelegten Wänden und Durchgängen", caption: "Entkerntes Dachgeschoss" },
  "entruempelung-haushaltsaufloesung": { src: z1, alt: "Wohnzimmer vor und nach der Entrümpelung: erst vollgestellt, danach leer und besenrein", caption: "Vorher und nachher: Wohnzimmer geräumt" },
  "renovierung": { src: z2, alt: "Mitarbeiter richtet mit einem Kreuzlinienlaser den Innenausbau aus", caption: "Ausrichten mit dem Laser vor dem Innenausbau" },
  "schadstoffe": { src: z3, alt: "Dachgeschoss mit alter Dämmung und Folie vor dem Ausbau", caption: "Alte Dachdämmung vor dem Ausbau" },
  "containerdienst": { src: z4, alt: "Absetzkipper-LKW mit blauem Container auf einem Grundstück", caption: "Container wird gestellt" },
  "demontage-einbauten": { src: z5, alt: "Abgehängte Decke demontiert, nur die Metall-Unterkonstruktion ist noch da", caption: "Abgehängte Decke demontiert" },
  "fliesen-boden-entfernen": { src: z6, alt: "Abgeschlagener Fliesenboden mit Schutt und Eimern", caption: "Fliesenboden entfernt" },
  "gewerbeaufloesung": { src: z7, alt: "Leere Gewerbehalle mit offener Deckenkonstruktion, Rollgerüst und abgedeckten Restmöbeln", caption: "Gewerbefläche nach der Räumung" },
  "keller-dachboden-garage-entruempeln": { src: z8, alt: "Dachboden vor und nach der Entrümpelung", caption: "Vorher und nachher: Dachboden entrümpelt" },
  "kleinere-abbrucharbeiten": { src: z9, alt: "Raum mit zurückgebauter Decke, die Holzbalken liegen frei", caption: "Alte Decke zurückgebaut" },
  "messie-wohnung-entruempeln": { src: z10, alt: "Stark vermülltes Zimmer vor der Räumung", caption: "Zimmer vor der Räumung" },
  "nachlassaufloesung": { src: z11, alt: "Arbeitszimmer vor und nach der Räumung: erst mit Schrank, Regalen und Schreibtisch, danach leer", caption: "Vorher und nachher: Arbeitszimmer geräumt" },
  "rueckbau-innenausbau": { src: z12, alt: "Neuer Durchgang zwischen zwei Räumen, die Laibungen sind frisch verputzt", caption: "Neuer Durchgang mit verputzten Laibungen" },
  "wanddurchbruch": { src: z13, alt: "Zwei frisch gebrochene Wanddurchbrüche in einer Wohnung", caption: "Neue Wanddurchbrüche" },
  "wohnungsaufloesung": { src: z14, alt: "Zimmer vor und nach der Wohnungsauflösung: erst voller Kartons und Säcke, danach leer", caption: "Vorher und nachher: Zimmer geräumt" },
};
