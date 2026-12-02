// Blendet [data-reveal]-Elemente beim Scrollen ein.
// Die Web Animations API ändert keine Attribute, React sieht beim Hydrieren also unverändertes HTML.
// Ohne JavaScript bleibt alles sichtbar. Eigene Datei statt Inline-Skript: React erzeugt <script async src> nie neu.
(() => {
  if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const run = () => {
    const reveals = new WeakMap();
    // Versteckt wird erst, wenn der Observer meldet, dass das Element außer Sicht ist. Kommt nie eine Meldung,
    // bleibt alles sichtbar, statt auf ein Einblenden zu warten, das nie passiert.
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const el = e.target;
        if (e.isIntersecting) {
          reveals.get(el)?.play();
          io.unobserve(el);
        } else if (!reveals.has(el)) {
          const i = parseFloat(el.style.getPropertyValue("--i")) || 0;
          const a = el.animate(
            [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }],
            { duration: 500, delay: i * 60, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
          );
          a.pause();
          reveals.set(el, a);
        }
      }
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
    // Springt die Tastatur in ein noch verstecktes Element, sofort ganz zeigen
    document.addEventListener("focusin", (e) => {
      const el = e.target instanceof Element && e.target.closest("[data-reveal]");
      const a = el && reveals.get(el);
      if (a && a.playState !== "finished") { a.finish(); io.unobserve(el); }
    });
    for (const el of document.querySelectorAll("[data-reveal]")) {
      // Schon sichtbar, wenn das Skript startet: stehen lassen statt kurz auszublenden
      if (el.getBoundingClientRect().top < innerHeight) continue;
      io.observe(el);
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
