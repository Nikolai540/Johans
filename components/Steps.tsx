// Ablauf als Zeitleiste auf dunklem Grund: große orange Nummer, Linie oben, kein Kartenkasten.
// cols: Spalten-Klassen fürs Raster, z. B. "sm:grid-cols-2 lg:grid-cols-4"
export function Steps({ items, cols }: { items: { title: string; text: string }[]; cols: string }) {
  return (
    <ol className={`mt-xxl grid gap-x-lg gap-y-xxl ${cols}`}>
      {items.map((s, i) => (
        <li key={s.title} data-reveal style={{ ["--i" as string]: i }} className="relative border-t border-on-dark-soft/30 pt-lg">
          <span aria-hidden className="absolute -top-[5px] left-0 size-[9px] bg-primary" />
          <span aria-hidden className="block text-display-lg text-primary tabular">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-sm text-title-lg text-on-dark">{s.title}</h3>
          <p className="mt-xs text-body-md text-on-dark-soft">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
