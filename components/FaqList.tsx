"use client";

import { useLayoutEffect, useRef } from "react";

// Häufige Fragen als schlichte Aufklappliste mit Trennlinien statt einzelner Karten.
// name: gleicher Name → immer nur eine Antwort offen.
// Die Liste reserviert die Höhe der längsten offenen Antwort, damit beim Aufklappen nichts darunter verrutscht.
export function FaqList({ items, name, start = 0 }: { items: { q: string; a: string }[]; name?: string; start?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const list = ref.current!;
    let width = 0;
    // Jede Antwort kurz einzeln öffnen und die Höhe messen. Läuft vor dem Zeichnen, man sieht davon nichts.
    const measure = (force = false) => {
      if (!force && list.offsetWidth === width) return;
      width = list.offsetWidth;
      const ds = [...list.querySelectorAll("details")];
      const wasOpen = ds.map((d) => d.open);
      list.style.minHeight = "";
      ds.forEach((d) => {
        d.removeAttribute("name");
        d.open = false;
      });
      let max = list.offsetHeight;
      for (const d of ds) {
        d.open = true;
        max = Math.max(max, list.offsetHeight);
        d.open = false;
      }
      ds.forEach((d, i) => {
        if (name) d.name = name;
        d.open = wasOpen[i];
      });
      list.style.minHeight = `${max}px`;
    };
    measure();
    // Neu messen bei anderer Breite und sobald die Schrift geladen ist
    const ro = new ResizeObserver(() => measure());
    ro.observe(list);
    document.fonts?.ready.then(() => measure(true));
    return () => ro.disconnect();
  }, [name]);

  return (
    <div ref={ref}>
      <div className="border-t border-hairline-strong">
        {items.map((f, i) => (
          <details key={f.q} name={name} data-reveal style={{ ["--i" as string]: start + (i % 3) }} className="group border-b border-hairline-strong">
            <summary className="flex min-h-11 cursor-pointer items-start justify-between gap-md py-md text-ink">
              <h3 className="text-title-md transition-colors duration-[180ms] group-open:text-secondary">{f.q}</h3>
              {/* Plus, das sich beim Öffnen zum Kreuz dreht */}
              <span aria-hidden className="relative mt-[3px] size-5 shrink-0 transition-transform duration-[240ms] ease-out group-open:rotate-45">
                <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-primary" />
                <span className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-primary" />
              </span>
            </summary>
            <p className="max-w-[64ch] pb-lg pr-xl text-body-md text-body">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
