import Image, { type StaticImageData } from "next/image";

import autoland from "@/public/images/partner/autoland-landsberg.png";
import auftragsbank from "@/public/images/partner/auftragsbank.png";
import bayregio from "@/public/images/partner/bayregio.png";
import kleinanzeigen from "@/public/images/partner/kleinanzeigen.png";
import lnDigital from "@/public/images/partner/ln-digital.png";
import solaris from "@/public/images/partner/solaris.png";

type Partner = {
  name: string;
  /** Ohne href steht das Logo ohne Link */
  href?: string;
  src: StaticImageData | string;
  width: number;
  /** Weiße Fläche hinter dunklen Logos, damit sie auf Anthrazit lesbar sind */
  light?: boolean;
};

// Logos liegen auf dem eigenen Server, damit beim Laden keine Daten an Dritte gehen
const partners: Partner[] = [
  { name: "Gelistet bei AWL Zentrum", href: "https://awl-zentrum.de", src: "/images/partner/awl-zentrum.svg", width: 143 },
  { name: "auftragsbank", href: "https://www.auftragsbank.de/", src: auftragsbank, width: 143, light: true },
  { name: "Solaris Landsberg am Lech", href: "https://www.solaris-am-lech.de/", src: solaris, width: 188 },
  { name: "BAYregio Landkreis Landsberg", href: "https://www.bayregio-ll.de/", src: bayregio, width: 122 },
  // PLATZHALTER: Link zur eigenen Kleinanzeigen-Seite ergänzen, sobald vorhanden. Logo laut Richtlinie mind. 140px breit, unverändert.
  { name: "Kleinanzeigen", src: kleinanzeigen, width: 185 },
  // Autoland hat noch keine eigene Website, darum der Link auf die Händlerseite bei mobile.de
  { name: "Autoland Landsberg bei mobile.de", href: "https://home.mobile.de/AUTOLANDLANDSBERGLANDSBERG", src: autoland, width: 148 },
  // PLATZHALTER: Link zu LN digital fehlt noch
  { name: "Website von LN digital", src: lnDigital, width: 169, light: true },
];

function Logo({ p, hidden }: { p: Partner; hidden: boolean }) {
  const img = (
    <Image
      src={p.src}
      alt={hidden ? "" : p.name}
      width={p.width}
      height={48}
      unoptimized={typeof p.src === "string"}
      className={`h-12 w-auto max-w-none ${p.light ? "rounded-[10px] bg-canvas px-xs py-xxs" : ""}`}
    />
  );
  return (
    <li aria-hidden={hidden || undefined} className="flex shrink-0 items-center px-lg">
      {p.href ? (
        <a href={p.href} target="_blank" rel="noopener" tabIndex={hidden ? -1 : undefined} className="flex min-h-11 items-center">
          {img}
        </a>
      ) : (
        img
      )}
    </li>
  );
}

// Logos laufen wie die Baustellen-Fotos langsam als Endlosband durch. Die Liste steht viermal im Band,
// die Animation schiebt es um die Hälfte weiter und springt dann unsichtbar zurück.
// Hält bei Maus oder Tastaturfokus an. Bei reduzierter Bewegung steht nur eine Liste, umbrechend, ohne Animation.
export function PartnerCarousel() {
  return (
    <div role="region" aria-roledescription="Karussell" aria-label="Unsere Partner" className="partner-marquee mt-md overflow-hidden">
      <ul className="partner-track flex w-max">
        {[0, 1, 2, 3].map((copy) =>
          partners.map((p) => (
            <Logo key={`${copy}-${p.name}`} p={p} hidden={copy > 0} />
          )),
        )}
      </ul>
    </div>
  );
}
