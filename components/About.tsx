import Image from "next/image";

import { ArrowIcon } from "@/components/Icons";
import { homeCopy } from "@/lib/homes";
import { startseiteFotos } from "@/lib/startseite-fotos";
import { aboutPage, type LocationId } from "@/lib/site";

export function About({ location }: { location: LocationId }) {
  const p = startseiteFotos.ansprechpartner;
  return (
    <section id="ueber-uns" aria-labelledby="ueber-uns-title" className="bg-canvas py-section">
      <div className="page-x mx-auto grid max-w-page gap-xxl lg:grid-cols-12 lg:items-center lg:gap-lg">
        <div className="lg:col-span-6 lg:col-start-1">
          <div>
            <h2 id="ueber-uns-title" data-reveal className="text-display-md lg:text-display-lg">
              Ein Ansprechpartner statt vieler Firmen
            </h2>
            <p data-reveal style={{ ["--i" as string]: 1 }} className="mt-lg max-w-[34ch] text-display-sm text-ink">
              Vom ersten Container bis zum fertig verlegten Boden.
            </p>
            <div data-reveal style={{ ["--i" as string]: 2 }} className="mt-xl max-w-[58ch] space-y-md text-body-md">
              <p>
                Wer ein Haus erbt, eine ältere Immobilie kauft oder umbaut, braucht selten nur einen Handgriff. Bei
                uns läuft alles zusammen: Wir entrümpeln, entkernen, bauen Asbest und andere Schadstoffe aus und
                renovieren danach. In einem Zeitplan und zum Festpreis, den Sie nach der kostenlosen Besichtigung
                bekommen.
              </p>
              <p>{homeCopy[location].aboutRegion}</p>
            </div>
            <a data-reveal style={{ ["--i" as string]: 3 }} href={aboutPage.href} className="link link-underlined mt-lg inline-flex min-h-11 items-center gap-xs text-title-sm text-ink">
              Mehr über J&L Bauprojekte
              <ArrowIcon className="size-4" />
            </a>
          </div>
        </div>

        <figure data-reveal style={{ ["--i" as string]: 1 }} className="lg:col-span-5 lg:col-start-8">
          <div className="relative aspect-[4/5] overflow-hidden bg-surface-card">
            <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" placeholder="blur" className="object-cover" />
          </div>
          <figcaption className="mt-xs text-body-sm text-body">{p.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
