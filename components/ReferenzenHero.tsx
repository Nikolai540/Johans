import { leistungen } from "@/lib/referenzen";

// Dunkler Kopf der Referenzseiten mit Leistungs-Reitern. aktiv = Slug der Leistung, ohne = Übersicht.
export function ReferenzenHero({
  crumbs,
  h1,
  subtitle,
  intro,
  aktiv,
}: {
  crumbs: { label: string; href?: string }[];
  h1: string;
  subtitle: string;
  intro: string;
  aktiv?: string;
}) {
  const tabs = [{ href: "/referenzen/", label: "Alle Projekte", slug: undefined as string | undefined }].concat(
    leistungen.map((l) => ({ href: `/referenzen/${l.slug}/`, label: l.label, slug: l.slug })),
  );

  return (
    <section aria-labelledby="seite-titel" className="gallery-wall on-dark bg-putz text-on-dark">
      <div className="page-x relative mx-auto max-w-page pb-xl pt-[calc(var(--spacing-xxl)+26px)] lg:pt-[calc(var(--spacing-section)+26px)]">
        <nav aria-label="Brotkrumen" className="text-body-sm text-on-dark-soft">
          <ol className="flex flex-wrap gap-xs">
            {[{ label: "Startseite", href: "/" }, ...crumbs].map((c) => (
              <li key={c.label} aria-current={c.href ? undefined : "page"}>
                {c.href ? (
                  <>
                    <a href={c.href} className="link">
                      {c.label}
                    </a>
                    <span aria-hidden> ›</span>
                  </>
                ) : (
                  c.label
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 id="seite-titel" data-rise className="mt-md text-display-md text-on-dark lg:text-display-xl">
          {h1}
        </h1>
        <p data-rise style={{ ["--i" as string]: 1 }} className="mt-md border-l-4 border-primary pl-md text-title-lg font-normal text-on-dark lg:text-display-sm lg:font-normal">
          {subtitle}
        </p>
        <p data-rise style={{ ["--i" as string]: 2 }} className="mt-md max-w-[60ch] pl-[20px] text-body-md text-on-dark-soft">
          {intro}
        </p>
        <nav aria-label="Referenzen nach Leistung" data-rise style={{ ["--i" as string]: 3 }} className="mt-xl">
          <ul className="flex flex-wrap justify-center gap-sm">
            {tabs.map((t) => {
              const on = t.slug === aktiv;
              return (
                <li key={t.href}>
                  <a
                    href={t.href}
                    aria-current={on ? "page" : undefined}
                    className={`btn px-lg ${on ? "btn-primary" : "border border-on-dark-soft/60 text-on-dark hover:border-primary hover:text-primary"}`}
                  >
                    {t.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </section>
  );
}
