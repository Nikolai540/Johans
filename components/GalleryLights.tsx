// Galerielicht der Referenzseiten. Die LED-Einbauspots sitzen in der Unterseite der Navbar
// (Abkofferung, SiteHeader). Von dort fällt warmweißes Licht auf die Putzwand. Die Lichtflecken hängen an der
// Navbar, bleiben also beim Scrollen stehen wie echte Einbauspots.
// Gehört als erstes Kind in ein <main className="gallery-room bg-putz">: das Licht liegt dann zwischen Putz und Inhalt.
// Aussehen: app/globals.css (.soffit*, .beam*).

/** Position der Spots in % der Breite; auf schmalen Bildschirmen nur die beiden äußeren */
export const spotPositions = ["16%", "50%", "84%"];
export const narrowHidden = (i: number) => (i === 1 ? " max-sm:hidden" : "");

export function GalleryLights() {
  return (
    <div aria-hidden className="beams">
      {spotPositions.map((left, i) => (
        <div key={left} className={`beam${narrowHidden(i)}`} style={{ left, ["--i" as string]: i }} />
      ))}
    </div>
  );
}
