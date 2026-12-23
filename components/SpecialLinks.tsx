import type { ServiceId } from "@/lib/content";
import { specialPages } from "@/lib/leistungslinks";

/** Textlinks von einer Leistung zu ihren Spezialseiten; ohne Spezialseite bleibt die Stelle leer */
export function SpecialLinks({ id, className = "" }: { id: ServiceId; className?: string }) {
  const links = specialPages[id];
  if (!links) return null;
  return (
    <span className={`flex flex-wrap gap-x-md text-body-sm font-normal text-ink ${className}`}>
      {links.map((l) => (
        <a key={l.href} href={l.href} className="link link-underlined inline-flex min-h-11 items-center">
          {l.label}
        </a>
      ))}
    </span>
  );
}
