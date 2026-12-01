import type { StaticImageData } from "next/image";

import baustelle from "@/public/images/ueber-uns/baustelle.jpg";
import johann from "@/public/images/ueber-uns/johann.jpg";
import schadstoffe from "@/public/images/schadstoffe/schadstoffe.jpg";

export type Placeholder = { src: StaticImageData; alt: string; caption: string };

// Eigene Fotos für Schadstoffe und Über uns. Foto tauschen: Datei unter gleichem Namen in
// public/images/schadstoffe/ bzw. ueber-uns/ ersetzen und alt (was zu sehen ist) und caption anpassen.
export const placeholders = {
  schadstoffe: {
    src: schadstoffe,
    alt: "Altes Dach aus Faserzement-Wellplatten mit Moos und Laub",
    caption: "Faserzement-Wellplatten: Bis 1993 enthielten sie oft Asbest",
  },
  johann: {
    src: johann,
    alt: "Johann Schmidt, Inhaber von J&L Bauprojekte, im Firmen-T-Shirt bei einer Haushaltsauflösung",
    caption: "Johann Schmidt, Inhaber",
  },
  baustelle: {
    src: baustelle,
    alt: "Zwei Mitarbeiter von J&L Bauprojekte lehnen an einem Container, dahinter das Firmenschild am Gerüst",
    caption: "Das Team von J&L Bauprojekte",
  },
} satisfies Record<string, Placeholder>;
