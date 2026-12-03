import type { Placeholder } from "@/lib/placeholders";

import ansprechpartner from "@/public/images/startseite/ansprechpartner.jpg";
import container from "@/public/images/startseite/container.jpg";
import entkernung from "@/public/images/startseite/entkernung.jpg";
import entruempelung from "@/public/images/startseite/entruempelung.jpg";
import renovierung from "@/public/images/startseite/renovierung.jpg";
import schadstoffe from "@/public/images/startseite/schadstoffe.jpg";

// Eigene Fotos der Startseite (Hero, „Ein Ansprechpartner“, Leistungs-Karten).
// Foto tauschen: Datei in public/images/startseite/ unter gleichem Namen ersetzen und Texte hier anpassen.
export const startseiteFotos = {
  entkernung: {
    src: entkernung,
    alt: "Entkernter Raum im Rohbau: Die offene Decke ist mit roten Baustützen abgefangen, am Boden liegt Bauschutt",
    caption: "Entkernung mit abgestützter Decke",
  },
  ansprechpartner: {
    src: ansprechpartner,
    alt: "Johann Schmidt, Inhaber von J&L Bauprojekte, packt bei einer Haushaltsauflösung Geschirr in einen Karton",
    caption: "Wir packen selbst mit an",
  },
  entruempelung: {
    src: entruempelung,
    alt: "Mitarbeiter von J&L Bauprojekte trägt einen Eimer mit Holzresten aus einem vollgestellten Keller",
    caption: "Kellerentrümpelung",
  },
  renovierung: {
    src: renovierung,
    alt: "Renovierter Raum mit abgehängter Decke, eingelassenen Spots und Wandleuchten",
    caption: "Renovierung mit neuer Decke und Beleuchtung",
  },
  schadstoffe: {
    src: schadstoffe,
    alt: "Verschlossener Sack mit dem Warnaufdruck Achtung, enthält Asbest",
    caption: "Asbest, sicher verpackt für die Entsorgung",
  },
  container: {
    src: container,
    alt: "Blauer Container, randvoll mit Bauschutt beladen",
    caption: "Container mit Bauschutt",
  },
} satisfies Record<string, Placeholder>;

export type StartseiteFoto = keyof typeof startseiteFotos;
