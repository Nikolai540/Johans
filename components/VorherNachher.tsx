import Image from "next/image";

import type { Referenz } from "@/lib/referenzen";

const label = "absolute top-sm z-10 px-sm py-xxs text-body-sm font-bold";

/** Vorher- und Nachher-Foto eines Projekts nebeneinander; ohne Vorher-Foto nur das Ergebnis über die volle Breite */
export function VorherNachher({ r, sizes }: { r: Referenz; sizes: string }) {
  const where = r.ortName ? ` in ${r.ortName}` : "";
  if (!r.vorher) {
    return (
      // Gleiche Höhe wie die Vorher/Nachher-Zeilen; das Foto wird vollständig gezeigt (nicht beschnitten),
      // der Rest des Rahmens zeigt dasselbe Foto unscharf und abgedunkelt.
      <figure className="relative aspect-[4/3] overflow-hidden bg-surface-dark-elevated lg:aspect-[8/3]">
        <Image src={r.bild} alt="" aria-hidden fill sizes="20vw" className="scale-110 object-cover opacity-50 blur-xl" />
        <Image src={r.bild} alt={`${r.titel}${where}`} fill sizes={sizes} className="object-contain" />
      </figure>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-[3px] bg-on-dark/80">
      {[
        { src: r.vorher, t: "Vorher", cls: "bg-surface-dark/85 text-on-dark" },
        { src: r.bild, t: "Nachher", cls: "bg-primary text-on-primary" },
      ].map((b) => (
        <figure key={b.t} className="relative aspect-[4/3] overflow-hidden bg-surface-dark-elevated">
          <Image src={b.src} alt={`${r.titel}${where}, ${b.t.toLowerCase()}`} fill sizes={sizes} className="object-cover" />
          <figcaption className={`${label} left-sm ${b.cls}`}>{b.t}</figcaption>
        </figure>
      ))}
    </div>
  );
}
