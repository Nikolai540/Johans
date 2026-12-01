import type { StaticImageData } from "next/image";

import g0_1 from "@/public/images/startseite/galerie/bild-1.jpg";
import g0_2 from "@/public/images/startseite/galerie/bild-2.jpg";
import g0_3 from "@/public/images/startseite/galerie/bild-3.jpg";
import g0_4 from "@/public/images/startseite/galerie/bild-4.jpg";
import g0_5 from "@/public/images/startseite/galerie/bild-5.jpg";
import g0_6 from "@/public/images/startseite/galerie/bild-6.jpg";
import g0_7 from "@/public/images/startseite/galerie/bild-7.jpg";
import g0_8 from "@/public/images/startseite/galerie/bild-8.jpg";
import g1_1 from "@/public/images/containerdienst/galerie/bild-1.jpg";
import g1_2 from "@/public/images/containerdienst/galerie/bild-2.jpg";
import g1_3 from "@/public/images/containerdienst/galerie/bild-3.jpg";
import g1_4 from "@/public/images/containerdienst/galerie/bild-4.jpg";
import g1_5 from "@/public/images/containerdienst/galerie/bild-5.jpg";
import g1_6 from "@/public/images/containerdienst/galerie/bild-6.jpg";
import g1_7 from "@/public/images/containerdienst/galerie/bild-7.jpg";
import g1_8 from "@/public/images/containerdienst/galerie/bild-8.jpg";
import g2_1 from "@/public/images/entkernung-abbruch-rueckbau/galerie/bild-1.jpg";
import g2_2 from "@/public/images/entkernung-abbruch-rueckbau/galerie/bild-2.jpg";
import g2_3 from "@/public/images/entkernung-abbruch-rueckbau/galerie/bild-3.jpg";
import g2_4 from "@/public/images/entkernung-abbruch-rueckbau/galerie/bild-4.jpg";
import g2_5 from "@/public/images/entkernung-abbruch-rueckbau/galerie/bild-5.jpg";
import g2_6 from "@/public/images/entkernung-abbruch-rueckbau/galerie/bild-6.jpg";
import g2_7 from "@/public/images/entkernung-abbruch-rueckbau/galerie/bild-7.jpg";
import g2_8 from "@/public/images/entkernung-abbruch-rueckbau/galerie/bild-8.jpg";
import g3_1 from "@/public/images/entruempelung-haushaltsaufloesung/galerie/bild-1.jpg";
import g3_2 from "@/public/images/entruempelung-haushaltsaufloesung/galerie/bild-2.jpg";
import g3_3 from "@/public/images/entruempelung-haushaltsaufloesung/galerie/bild-3.jpg";
import g3_4 from "@/public/images/entruempelung-haushaltsaufloesung/galerie/bild-4.jpg";
import g3_5 from "@/public/images/entruempelung-haushaltsaufloesung/galerie/bild-5.jpg";
import g3_6 from "@/public/images/entruempelung-haushaltsaufloesung/galerie/bild-6.jpg";
import g3_7 from "@/public/images/entruempelung-haushaltsaufloesung/galerie/bild-7.jpg";
import g3_8 from "@/public/images/entruempelung-haushaltsaufloesung/galerie/bild-8.jpg";
import g4_1 from "@/public/images/renovierung/galerie/bild-1.jpg";
import g4_2 from "@/public/images/renovierung/galerie/bild-2.jpg";
import g4_3 from "@/public/images/renovierung/galerie/bild-3.jpg";
import g4_4 from "@/public/images/renovierung/galerie/bild-4.jpg";
import g4_5 from "@/public/images/renovierung/galerie/bild-5.jpg";
import g4_6 from "@/public/images/renovierung/galerie/bild-6.jpg";
import g4_7 from "@/public/images/renovierung/galerie/bild-7.jpg";
import g4_8 from "@/public/images/renovierung/galerie/bild-8.jpg";
import g5_1 from "@/public/images/schadstoffe/galerie/bild-1.jpg";
import g5_2 from "@/public/images/schadstoffe/galerie/bild-2.jpg";
import g5_3 from "@/public/images/schadstoffe/galerie/bild-3.jpg";
import g5_4 from "@/public/images/schadstoffe/galerie/bild-4.jpg";
import g5_5 from "@/public/images/schadstoffe/galerie/bild-5.jpg";
import g5_6 from "@/public/images/schadstoffe/galerie/bild-6.jpg";
import g5_7 from "@/public/images/schadstoffe/galerie/bild-7.jpg";
import g5_8 from "@/public/images/schadstoffe/galerie/bild-8.jpg";

export type GalleryItem = { src: StaticImageData; alt: string; caption: string; placeholder?: boolean };

// Ein Karussell pro Seite, Fotos in public/images/<seite>/galerie/bild-1.jpg bis bild-8.jpg, Bildtexte in derselben Reihenfolge.
// Foto tauschen: Datei ersetzen und alt (was zu sehen ist) und caption (Bildtext) hier anpassen.
// Ab etwa 5 Bildern läuft das Karussell ruckelfrei. Querformat füllt den Rahmen, Hochformat wird ganz gezeigt.
const item = (src: StaticImageData, alt: string, caption: string): GalleryItem => ({ src, alt, caption });

export const galleries: Record<string, GalleryItem[]> = {
  "startseite": [
    item(g0_1, "Mitarbeiter trennt mit dem Winkelschleifer einen Stahlträger, Funken sprühen", "Stahlträger wird getrennt"),
    item(g0_2, "Kran-Kübel voller alter Dachziegel über dem Dach", "Dachziegel werden per Kran abgetragen"),
    item(g0_3, "Mitarbeiter streicht eine Wand mit der Farbrolle", "Wände streichen"),
    item(g0_4, "Mitarbeiter mit Gehörschutz stemmt eine Wand neben dem Fenster auf", "Wanddurchbruch"),
    item(g0_5, "Wohnzimmer vor und nach der Räumung", "Vorher und nachher: Wohnzimmer geräumt"),
    item(g0_6, "Absetzkipper-LKW mit blauem Container", "Container wird gestellt"),
    item(g0_7, "Verschlossener Sack mit Asbest-Warnaufdruck", "Asbest, sicher verpackt"),
    item(g0_8, "Bad im Rohbau mit neuem Vorwandelement und neuen Leitungen", "Bad im Rohbau"),
  ],
  "containerdienst": [
    item(g1_1, "Absetzkipper-LKW mit blauem Container auf einem Grundstück", "Container wird gestellt"),
    item(g1_2, "Abrollcontainer, randvoll mit Bauschutt", "Container mit Bauschutt"),
    item(g1_3, "Zwei lange Abrollcontainer am Straßenrand", "Abrollcontainer am Straßenrand"),
    item(g1_4, "Kipper mit Bauschutt, davor ein Haufen Ziegel", "Bauschutt wird verladen"),
    item(g1_5, "Absetzcontainer mit Grünschnitt und Sperrmüll", "Container mit Sperrmüll und Grünschnitt"),
    item(g1_6, "Transporter, beladen mit Möbeln und Schränken", "Möbel auf dem Weg zur Entsorgung"),
    item(g1_7, "Schuttrutsche am Gerüst und Motor-Dumper", "Schuttrutsche und Dumper"),
    item(g1_8, "Kran-Kübel voller alter Dachziegel über dem Dach", "Dachziegel werden per Kran abgetragen"),
  ],
  "entkernung-abbruch-rueckbau": [
    item(g2_1, "Mitarbeiter trennt mit dem Winkelschleifer einen Stahlträger, Funken sprühen", "Stahlträger wird getrennt"),
    item(g2_2, "Mitarbeiter mit Gehörschutz stemmt eine Wand neben dem Fenster auf", "Wanddurchbruch"),
    item(g2_3, "Großer Durchbruch in einer Wand, davor Schutt und ein Bausauger", "Durchbruch zum Nebenraum"),
    item(g2_4, "Raum mit freigelegter Holzbalkendecke und roten Baustützen", "Decke freigelegt und abgestützt"),
    item(g2_5, "Geöffnete Zwischendecke mit Baustützen, Blick in das Stockwerk darunter", "Zwischendecke geöffnet"),
    item(g2_6, "Freigelegte Holzbalken einer Zwischendecke mit Ziegeln dazwischen", "Holzbalkendecke freigelegt"),
    item(g2_7, "Raum voller abgebrochener Ziegelsteine", "Ziegelwände abgebrochen"),
    item(g2_8, "Mitarbeiter misst mit einem Kreuzlinienlaser im entkernten Raum", "Ausmessen nach der Entkernung"),
  ],
  "entruempelung-haushaltsaufloesung": [
    item(g3_1, "Wohnzimmer vor und nach der Räumung", "Vorher und nachher: Wohnzimmer"),
    item(g3_2, "Zimmer vor und nach der Räumung", "Vorher und nachher: Zimmer"),
    item(g3_3, "Arbeitszimmer vor und nach der Räumung", "Vorher und nachher: Arbeitszimmer"),
    item(g3_4, "Dachboden vor und nach der Entrümpelung", "Vorher und nachher: Dachboden"),
    item(g3_5, "Garage vor und nach der Entrümpelung", "Vorher und nachher: Garage"),
    item(g3_6, "Kellerverschlag vor und nach der Räumung", "Vorher und nachher: Kellerverschlag"),
    item(g3_7, "Kellerabteil vor und nach der Räumung", "Vorher und nachher: Kellerabteil"),
    item(g3_8, "Kellerraum vor und nach der Räumung", "Vorher und nachher: Kellerraum"),
  ],
  "renovierung": [
    item(g4_1, "Mitarbeiter streicht eine Wand mit der Farbrolle", "Wände streichen"),
    item(g4_2, "Raum mit abgehängter Decke und Wandleuchten, kurz vor der Fertigstellung", "Kurz vor der Fertigstellung"),
    item(g4_3, "Renovierter Raum mit abgehängter Decke, Spots und Wandleuchten", "Neue Decke mit Lichtvoute"),
    item(g4_4, "Raum mit neuen Wandfliesen und frisch gestrichenen Wänden", "Neue Fliesen"),
    item(g4_5, "Bad im Rohbau mit neuem Vorwandelement und neuen Leitungen", "Bad im Rohbau"),
    item(g4_6, "Neue Fußbodendämmung mit Leitungen vor dem Estrich", "Fußbodenaufbau"),
    item(g4_7, "Neuer Holzboden im Dachgeschoss", "Holzboden im Dachgeschoss"),
    item(g4_8, "Metall-Unterkonstruktion für eine neue Trockenbau-Decke", "Trockenbau-Decke"),
  ],
  "schadstoffe": [
    item(g5_1, "Verschlossener Sack mit Asbest-Warnaufdruck", "Asbest, sicher verpackt"),
    item(g5_2, "Dach aus alten Faserzement-Wellplatten, im Vordergrund orange Arbeitshandschuhe", "Wellplatten vor dem Abbau"),
    item(g5_3, "Alter Bitumen-Kleber mit EMFA-Etikett in einer Raumecke", "Alter Bitumen-Kleber (PAK)"),
    item(g5_4, "Nahaufnahme von Bitumen-Kleber mit EMFA-Etikett", "Teerhaltiger Kleber"),
    item(g5_5, "Rollen und Platten alter Mineralwolle", "Alte Mineralwolle (KMF)"),
    item(g5_6, "Alte Mineralwolle zwischen Holzlatten in einer Wand", "Mineralwolle in der Wand"),
    item(g5_7, "Verschlossene Säcke mit Mineralwolle im Dachgeschoss", "Mineralwolle, verpackt für die Entsorgung"),
    item(g5_8, "Ausgebaute Dämmung auf dem Boden eines Dachzimmers", "Ausgebaute Dämmung"),
  ],
};
