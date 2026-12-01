// Goldener Bilderrahmen: vier Leisten mit Gehrung, Profil und Licht in app/globals.css (.gold-frame)
export function GoldFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`gold-frame ${className}`}>
      <span aria-hidden className="gf-side gf-top" />
      <span aria-hidden className="gf-side gf-right" />
      <span aria-hidden className="gf-side gf-bottom" />
      <span aria-hidden className="gf-side gf-left" />
      <div className="gf-picture">{children}</div>
    </div>
  );
}
