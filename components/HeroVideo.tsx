"use client";

import { useEffect, useState } from "react";

// Video im Hero, nur wenn der Bildschirm hochkant ist (Handy, Tablet hochkant) und Bewegung nicht reduziert ist.
// Erst dann wird das Video überhaupt geladen; sonst bleibt die Foto-Überblendung darunter sichtbar.
const query = "(orientation: portrait) and (prefers-reduced-motion: no-preference)";

export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setOn(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (!on) return null;
  return (
    <video
      aria-hidden
      className="absolute inset-0 -z-10 size-full object-cover"
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
    />
  );
}
