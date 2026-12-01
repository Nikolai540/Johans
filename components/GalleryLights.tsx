// Galerielicht der Referenzseiten. Die LED-Einbauspots sitzen in der Unterseite der Navbar
// (Trockenbau-Abkofferung, SiteHeader). Von dort fällt neutralweißes Licht als weicher Kegel bis zum
// unteren Bildschirmrand. Die Kegel hängen an der Navbar, bleiben also beim Scrollen stehen wie echte Einbauspots.
// Aussehen: app/globals.css (.soffit*, .beam*).

/** Position der Spots in % der Breite; auf schmalen Bildschirmen nur die beiden äußeren */
export const spotPositions = ["16%", "50%", "84%"];
export const narrowHidden = (i: number) => (i === 1 ? " max-sm:hidden" : "");

export function GalleryLights() {
  return (
    <div aria-hidden className="beams">
      {spotPositions.map((left, i) => (
        <div key={left} className={`beam${narrowHidden(i)}`} style={{ left, ["--i" as string]: i }}>
          <span className="beam-relief" />
          <span className="beam-glow" />
        </div>
      ))}
    </div>
  );
}
