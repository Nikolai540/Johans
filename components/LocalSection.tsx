import Image from "next/image";
import type { ReactNode } from "react";

import { keepRatio } from "@/lib/images";
import type { Placeholder } from "@/lib/placeholders";
import { regionById, type RegionId } from "@/lib/regions";

// "Leistung in Landsberg und Umgebung": Ortsbezug für die Suche plus interne Links.
// Ortsnamen im Text verlinken auf ihre Einsatzgebiet-Seite, „Referenzen“ auf die Referenz-Galerie der Leistung.
// Jedes Ziel nur beim ersten Vorkommen.
const towns: [string, RegionId][] = [
  ["Landsberg am Lech", "landsberg"],
  ["Ammersee-Region", "ammersee"],
  ["Ammersee", "ammersee"],
  ["Buchloe", "buchloe"],
  ["Augsburg", "augsburg"],
  ["Schongau", "schongau"],
  ["Allgäu", "allgaeu"],
];

function linkWords(paragraphs: string[], targets: [string, string][]) {
  const pattern = new RegExp(`(${targets.map(([t]) => t).join("|")})`, "g");
  const used = new Set<string>();
  return paragraphs.map((p) =>
    p.split(pattern).map((part, i): ReactNode => {
      const href = targets.find(([t]) => t === part)?.[1];
      if (!href || used.has(href)) return part;
      used.add(href);
      return (
        <a key={i} href={href} className="link link-underlined text-ink">
          {part}
        </a>
      );
    }),
  );
}

type Link = { href: string; label: string };

// Als Liste statt im Fließtext: jeder Link mindestens 44 px hoch, damit man auf dem Handy den richtigen trifft
const list = (label: string, links: Link[]) => (
  <div>
    <p>{label}</p>
    <ul className="mt-xxs flex flex-wrap gap-x-md">
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href} className="link link-underlined inline-flex min-h-11 items-center font-bold text-ink">
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export function LocalSection({
  h2,
  paragraphs,
  related,
  referenzen,
  others,
  photo,
}: {
  h2: string;
  paragraphs: string[];
  related?: Link[];
  /** Referenz-Galerie dieser Leistung */
  referenzen?: string;
  others: Link[];
  /** zweites Foto der Seite, links unter der Überschrift */
  photo?: Placeholder;
}) {
  return (
    <section aria-labelledby="lokal-titel" className="bg-surface-soft py-section">
      <div className="page-x mx-auto grid max-w-page gap-xl lg:grid-cols-12 lg:gap-lg">
        <div className="lg:col-span-5">
          <h2 id="lokal-titel" data-reveal className="text-display-md">
            {h2}
          </h2>
          {photo && (
            <figure data-reveal style={{ ["--i" as string]: 1 }} className="mt-xl">
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-card" style={keepRatio(photo.src)}>
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" placeholder="blur" className="object-cover" />
              </div>
              <figcaption className="mt-xs text-body-sm text-body">{photo.caption}</figcaption>
            </figure>
          )}
        </div>
        <div data-reveal style={{ ["--i" as string]: 1 }} className="space-y-md text-body-md lg:col-span-6 lg:col-start-7">
          {linkWords(paragraphs, [
            ...towns.map(([t, id]): [string, string] => [t, regionById(id).href]),
            ...(referenzen ? [["Referenzen", referenzen] as [string, string]] : []),
          ]).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {related && list("Speziell für Sie:", related)}
          {list("Ebenfalls im Angebot:", others)}
        </div>
      </div>
    </section>
  );
}
