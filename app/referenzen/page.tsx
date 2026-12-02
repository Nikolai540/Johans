import type { Metadata } from "next";
import Image from "next/image";

import { GoldFrame } from "@/components/GoldFrame";
import { ArrowIcon, PinIcon } from "@/components/Icons";
import { GalleryLights } from "@/components/GalleryLights";
import { JsonLd } from "@/components/JsonLd";
import { MobileActions } from "@/components/MobileActions";
import { ReferenzenHero } from "@/components/ReferenzenHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { leistungen, referenzenFuer, titelbilder } from "@/lib/referenzen";
import { site } from "@/lib/site";
import { openGraph } from "@/lib/meta";

const path = "/referenzen/";
const title = `Referenzen: Entrümpelung, Entkernung & mehr | ${site.name}`;
const description =
  "Vorher-Nachher-Bilder unserer Projekte im Raum Landsberg am Lech: Entkernung, Entrümpelung, Renovierung und Schadstoffsanierung.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: openGraph(path, title, description),
};

export default function Referenzen() {
  const url = `${site.url}${path}`;
  const schema = [
    { "@type": "CollectionPage", "@id": `${url}#seite`, url, name: title, description },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Referenzen", item: url },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <a href="#inhalt" className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:top-xs focus:left-xs focus:z-[60]">
        Zum Inhalt springen
      </a>
      <SiteHeader />
      <main id="inhalt" className="gallery-room bg-putz">
        <GalleryLights />
        <ReferenzenHero
          crumbs={[{ label: "Referenzen" }]}
          h1="Unsere Referenzen"
          subtitle="Echte Projekte. Sichtbare Ergebnisse."
          intro="Überzeugen Sie sich von unserer Arbeit. Wählen Sie eine Leistung und sehen Sie Vorher-Nachher-Bilder unserer Projekte aus der Region."
        />

        <section aria-label="Galerien nach Leistung" className="gallery-wall on-dark pb-section text-on-dark">
          <ul className="gallery-frames page-x mx-auto grid max-w-page gap-xxl md:grid-cols-2 md:gap-xl">
            {leistungen.map((l, i) => {
              const projekte = referenzenFuer(l.slug);
              const titelbild = titelbilder[l.slug] ?? { src: projekte[0].bild, alt: projekte[0].titel };
              const orte = [...new Set(projekte.flatMap((p) => (p.ortName ? [p.ortName] : [])))];
              return (
                <li key={l.slug} data-reveal style={{ ["--i" as string]: i % 2 }}>
                  <a href={`/referenzen/${l.slug}/`} className="group block">
                    <GoldFrame className="transition-transform duration-[240ms] ease-out group-hover:-translate-y-1">
                      <div className="relative aspect-[16/10] bg-surface-dark-elevated">
                        <Image src={titelbild.src} alt={titelbild.alt} fill sizes="(min-width: 48rem) 45vw, 100vw" className="object-cover" />
                      </div>
                    </GoldFrame>
                    <div className="mt-md flex items-start justify-between gap-md">
                      <div>
                        <h2 className="text-display-sm text-on-dark">{l.title}</h2>
                        <p className="mt-xxs text-body-md text-on-dark-soft">{l.intro}</p>
                        <p className="mt-xs flex items-start gap-xs text-body-sm text-on-dark-soft">
                          <PinIcon className="mt-[2px] size-4 shrink-0 text-primary" />
                          {projekte.length} {projekte.length === 1 ? "Projekt" : "Projekte"}
                          {orte.length > 0 && ` · ${orte.join(", ")}`}
                        </p>
                      </div>
                      <span aria-hidden className="btn btn-primary size-12 shrink-0 p-0 group-hover:bg-primary-active">
                        <ArrowIcon className="size-5" />
                      </span>
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
      <SiteFooter bare />
      <MobileActions />
    </>
  );
}
