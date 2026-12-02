// Die Navbar ist auf jeder Seite ein Kasten (Abkofferung) mit LED-Einbauspots in der Unterseite (Soffit).
// Auf den Referenzseiten fällt von dort warmweißes Licht auf die Putzwand (GalleryLights). Die Lichtflecken
// hängen an der Navbar, bleiben also beim Scrollen stehen wie echte Einbauspots.
// Aussehen: app/globals.css (.soffit*, .beam*).

/** Position der Spots in % der Breite; auf schmalen Bildschirmen nur die beiden äußeren */
const spotPositions = ["16%", "50%", "84%"];
const narrowHidden = (i: number) => (i === 1 ? " max-sm:hidden" : "");

/** Unterseite des Kastens mit den Spots, gehört direkt unter die Front (.soffit-front) */
export function Soffit() {
  return (
    <div aria-hidden className="soffit">
      {spotPositions.map((left, i) => (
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
