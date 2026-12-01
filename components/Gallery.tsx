import { ArrowIcon, InstagramIcon } from "@/components/Icons";
import { GalleryCarousel } from "@/components/GalleryCarousel";
import type { GalleryItem } from "@/lib/gallery";
import { site } from "@/lib/site";

// Fotos von den Baustellen (Startseite und große Leistungsseiten): Text oben, darunter der Bilderstreifen über die volle Breite.
// instagram: Hinweis auf das Instagram-Profil unter dem Bilderstreifen (Startseite)
export function Gallery({ items, instagram = false }: { items: GalleryItem[]; instagram?: boolean }) {
  return (
    <section id="baustellen" aria-labelledby="baustellen-title" className="on-dark bg-putz py-section text-on-dark">
      <div className="page-x mx-auto flex max-w-page flex-col gap-lg lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[40rem]">
          <h2 id="baustellen-title" data-reveal className="text-display-md text-on-dark lg:text-display-lg">
            Einblicke in unsere Baustellen
          </h2>
          <p data-reveal style={{ ["--i" as string]: 1 }} className="mt-lg text-body-md text-on-dark sm:text-title-md sm:font-light">
            Entkernen, räumen, renovieren: So sieht es auf unseren Baustellen aus, vom ersten Container bis zur
            besenreinen Übergabe.
          </p>
        </div>
        <a data-reveal style={{ ["--i" as string]: 2 }} href="#kontakt-formular" className="btn btn-primary shrink-0 self-start lg:self-auto">
          Kostenlose Besichtigung anfragen
          <ArrowIcon className="size-4" />
        </a>
      </div>
      <GalleryCarousel items={items} className="mt-xxl" />
      {instagram && (
        <div data-reveal className="page-x mx-auto mt-xxl flex max-w-page flex-col items-center gap-md text-center sm:flex-row sm:justify-center sm:gap-lg">
          <p className="text-title-md text-on-dark">Sie wollen mehr Einblicke in unsere Baustellen? Dann folgen Sie uns auf Instagram.</p>
          {/* Logo als plastische App-Kachel, ohne Button-Fläche */}
          <a href={site.instagram} target="_blank" rel="noopener" className="ig-link group inline-flex min-h-11 shrink-0 items-center gap-sm text-title-md text-on-dark">
            <span className="ig-tile">
              <InstagramIcon className="size-full" />
            </span>
            <span className="link group-hover:decoration-current">@jl_bauprojekte</span>
          </a>
        </div>
      )}
    </section>
  );
}
