// Die Navbar ist auf jeder Seite ein Kasten (Abkofferung) mit dunkler Unterseite (Soffit).
// Nur auf den Referenzseiten sitzen darin LED-Einbauspots, von denen warmweißes Licht auf die Putzwand fällt
// (GalleryLights). Die Lichtflecken hängen an der Navbar, bleiben also beim Scrollen stehen wie echte Einbauspots.
// Aussehen: app/globals.css (.soffit*, .beam*).

/** Position der Spots in % der Breite; auf schmalen Bildschirmen nur die beiden äußeren */
const spotPositions = ["16%", "50%", "84%"];
const narrowHidden = (i: number) => (i === 1 ? " max-sm:hidden" : "");

/** Unterseite des Kastens, gehört direkt unter die Front (.soffit-front). spots: mit Einbauspots (Referenzseiten) */
export function Soffit({ spots = false }: { spots?: boolean }) {
  return (
    <div aria-hidden className="soffit">
      {spots &&
        spotPositions.map((left, i) => (
          <span key={left} className={`soffit-spot${narrowHidden(i)}`} style={{ left, ["--i" as string]: i }} />
        ))}
    </div>
  );
}

/** Gehört als erstes Kind in ein <main className="gallery-room bg-putz">: das Licht liegt dann zwischen Putz und Inhalt */
export function GalleryLights() {
  return (
    <div aria-hidden className="beams">
      {spotPositions.map((left, i) => (
        <div key={left} className={`beam${narrowHidden(i)}`} style={{ left, ["--i" as string]: i }} />
      ))}
    </div>
  );
}
