import { ConsentSettingsButton } from "@/components/CookieBanner";
import { Logo } from "@/components/Logo";
import { PartnerCarousel } from "@/components/PartnerCarousel";
import { photos } from "@/lib/images";
import { nav, serviceNav, site } from "@/lib/site";

/** home: Startseite, auf der der Footer steht – Sprungmarken wie "/#faq" bleiben dann auf dieser Seite.
 *  bare: ohne den dunklen Block mit Gruß, Adresse und Partnern (Referenzseiten) */
export function SiteFooter({ home = "/", bare = false }: { home?: string; bare?: boolean }) {
  // Nur Fotos, die noch wirklich von Wikimedia stammen und genutzt werden: Bayertor (FAQ der Startseite)
  // und Lechwehr (Vorschaubild beim Teilen). Alle übrigen Bilddateien sind inzwischen eigene Fotos.
  const credits = [photos.landsbergBayertor, photos.landsbergLechwehr].map((p) => p.credit);

  return (
    <footer className="bg-surface-soft pt-section pb-[calc(var(--spacing-xxl)+88px)] lg:pb-xxl">
      <div className="page-x mx-auto max-w-page">
        {!bare && (
        <div className="on-dark bg-putz relative grid gap-xxl p-lg text-on-dark sm:p-xxl lg:grid-cols-2">
          <div>
            <Logo alt={site.name} className="mb-xl h-auto w-64 max-w-full" />
            <p className="text-display-md text-on-dark">Bis bald in Landsberg.</p>
            <p className="mt-md max-w-[44ch] text-body-md text-on-dark-soft">
              Voller Keller, Altbau vor der Sanierung oder ein Boden, der raus muss: Rufen Sie an, wir sehen uns das an. In
              Landsberg am Lech, Kaufering, Buchloe, Augsburg, Mindelheim, Schongau, am Ammersee und im Allgäu.
            </p>
          </div>
          <div className="flex gap-lg lg:items-center lg:justify-end">
            <address className="grid gap-xs not-italic text-title-md text-on-dark lg:justify-items-end lg:text-right">
              <a href={site.phone.href} className="link inline-flex min-h-11 items-center tabular">
                {site.phone.display}
              </a>
              <a href={`mailto:${site.email}`} className="link inline-flex min-h-11 items-center break-all">
                {site.email}
              </a>
              <span className="font-light">
                {site.address.street && <span className="block">{site.address.street}</span>}
                {site.address.postalCode} {site.address.locality}
              </span>
              <span className="font-light">
                <span className="block">{site.branch.street}</span>
                {site.branch.postalCode} {site.branch.locality}
              </span>
            </address>
          </div>
          <div className="min-w-0 border-t border-surface-dark-elevated pt-lg lg:col-span-2">
            <p className="text-title-sm text-on-dark">Unsere Partner</p>
            <PartnerCarousel />
            {/* Gegenlink für den Eintrag bei BAYregio, so von BAYregio erbeten */}
            <p className="flex flex-wrap gap-x-lg text-body-md">
              <a href="https://www.bayregio.de/vilgertshofen/" target="_blank" rel="noopener" className="link inline-flex min-h-11 items-center text-on-dark">
                BAYregio Vilgertshofen
              </a>
              <a href="https://www.bayregio-ll.de" target="_blank" rel="noopener" className="link inline-flex min-h-11 items-center text-on-dark">
                BAYregio Landkreis Landsberg
              </a>
            </p>
          </div>
        </div>
        )}

        <div className={`grid gap-xl lg:grid-cols-12 ${bare ? "" : "mt-xxl"}`}>
          <nav aria-label="Fußnavigation" className="lg:col-span-4">
            <ul className="grid grid-cols-2 gap-x-lg text-body-md text-ink">
              {[...serviceNav, ...nav].map((l) => (
                <li key={l.href}>
                  <a href={l.href.startsWith("/#") ? home + l.href.slice(1) : l.href} className="link inline-flex min-h-11 items-center">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/impressum/" className="link inline-flex min-h-11 items-center">
                  Impressum
                </a>
              </li>
              <li>
                <a href="/datenschutz/" className="link inline-flex min-h-11 items-center">
                  Datenschutz
                </a>
              </li>
              <li>
                <ConsentSettingsButton className="link inline-flex min-h-11 cursor-pointer items-center text-left" />
              </li>
            </ul>
          </nav>
          <div className="lg:col-span-8">
            <p className="text-title-sm text-ink">Bildnachweise</p>
            <p className="mt-xs text-body-sm text-body">
              Diese Fotos stammen von Wikimedia Commons. Die mit „Symbolbild“ gekennzeichneten zeigen keine Projekte von{" "}
              {site.name}.{" "}
              {credits.map((c, i) => (
                <span key={c.source}>
                  <a href={c.source} className="link link-underlined" rel="noopener">
                    „{c.title}“
                  </a>{" "}
                  von {c.author},{" "}
                  <a href={c.licenseUrl} className="link link-underlined" rel="license noopener">
                    {c.license}
                  </a>
                  {i < credits.length - 1 ? "; " : "."}
                </span>
              ))}
            </p>
          </div>
        </div>

        <p className="mt-xxl text-center text-body-sm text-body">
          © {new Date().getFullYear()} {site.name} · {site.address.locality}
        </p>
      </div>
    </footer>
  );
}
