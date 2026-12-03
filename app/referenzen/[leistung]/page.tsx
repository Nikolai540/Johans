import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArrowIcon } from "@/components/Icons";
import { GalleryLights } from "@/components/GalleryLights";
import { JsonLd } from "@/components/JsonLd";
import { MobileActions } from "@/components/MobileActions";
import { ReferenzenHero } from "@/components/ReferenzenHero";
import { ReferenzFilter } from "@/components/ReferenzFilter";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { leistungBySlug, leistungen, referenzenFuer } from "@/lib/referenzen";
import { site } from "@/lib/site";
import { openGraph } from "@/lib/meta";

type Props = { params: Promise<{ leistung: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => leistungen.map((l) => ({ leistung: l.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = leistungBySlug((await params).leistung);
  if (!l) return {};
  const path = `/referenzen/${l.slug}/`;
  const title = `Referenzen ${l.title} | ${site.name}`;
  const description = `Vorher-Nachher-Bilder: ${l.title} von ${site.name} im Raum Landsberg am Lech. ${l.intro}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: openGraph(path, title, description),
  };
}

export default async function ReferenzenLeistung({ params }: Props) {
  const l = leistungBySlug((await params).leistung);
  if (!l) notFound();
  const items = referenzenFuer(l.slug);
  const url = `${site.url}/referenzen/${l.slug}/`;
  const schema = [
    { "@type": "CollectionPage", "@id": `${url}#seite`, url, name: `Referenzen ${l.title}` },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Referenzen", item: `${site.url}/referenzen/` },
        { "@type": "ListItem", position: 3, name: l.label, item: url },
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
          crumbs={[{ label: "Referenzen", href: "/referenzen/" }, { label: l.label }]}
          h1={`Referenzen ${l.label}`}
          subtitle={l.title}
          intro={l.intro}
          aktiv={l.slug}
        />

        <section aria-label={`Projekte ${l.label}`} className="gallery-wall on-dark flow-root pb-section text-on-dark">
          <div className="page-x mx-auto max-w-page">
            <ReferenzFilter items={items} />
            <p className="mt-xxl text-body-md text-on-dark-soft">
              Mehr zur Leistung:{" "}
              <a href={l.page} className="link link-underlined inline-flex items-center gap-xs font-bold text-on-dark">
                {l.title}
                <ArrowIcon className="size-4" />
              </a>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter bare />
      <MobileActions />
    </>
  );
}
