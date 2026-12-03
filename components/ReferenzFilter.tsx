"use client";

import { useState } from "react";

import { ClockIcon, LayersIcon, PinIcon } from "@/components/Icons";
import { VorherNachher } from "@/components/VorherNachher";
import type { Referenz } from "@/lib/referenzen";

// Projektliste einer Leistung mit Filter nach Ort. Es erscheinen nur Orte, zu denen es Projekte gibt.
export function ReferenzFilter({ items }: { items: Referenz[] }) {
  const [ort, setOrt] = useState<string | null>(null);
  const orte = [...new Map(items.filter((r) => r.ort).map((r) => [r.ort!, r.ortName!])).entries()];
  const sichtbar = ort ? items.filter((r) => r.ort === ort) : items;
  const count = (id: string) => items.filter((r) => r.ort === id).length;

  const chip = (on: boolean) =>
    `inline-flex min-h-11 items-center gap-xs border px-md text-title-sm transition-colors duration-[180ms] ${
      on ? "border-primary bg-primary text-on-primary" : "border-on-dark-soft/50 text-on-dark hover:border-primary hover:text-primary"
    }`;

  return (
    <>
      {/* Filter erst, wenn Projekte mit bekanntem Ort da sind */}
      {orte.length > 0 && (
      <div role="group" aria-label="Nach Ort filtern" className="flex flex-wrap items-center justify-center gap-xs">
        <span className="mr-xs flex items-center gap-xs text-body-sm text-on-dark-soft">
          <PinIcon className="size-4 text-primary" />
          Ort:
        </span>
        <button type="button" aria-pressed={ort === null} onClick={() => setOrt(null)} className={chip(ort === null)}>
          Alle Orte <span className="font-light tabular">({items.length})</span>
        </button>
        {orte.map(([id, name]) => (
          <button key={id} type="button" aria-pressed={ort === id} onClick={() => setOrt(id)} className={chip(ort === id)}>
            {name} <span className="font-light tabular">({count(id)})</span>
          </button>
        ))}
      </div>
      )}

      <p aria-live="polite" className="sr-only">
        {sichtbar.length} Projekte angezeigt
      </p>

      <ul className="mt-xl grid gap-xl">
        {sichtbar.map((r) => (
          <li key={r.id} className="gallery-row grid border border-surface-dark-elevated bg-surface-dark/70 lg:grid-cols-[2fr_1fr]">
            <VorherNachher r={r} sizes="(min-width: 64rem) 33vw, 50vw" />
            <div className="card-cut relative flex flex-col justify-center gap-md border-r-4 border-primary p-lg [--cut:24px] lg:p-xl">
              <h2 className="text-display-sm text-on-dark">{r.titel}</h2>
              <dl className="grid gap-sm text-body-md text-on-dark">
                {r.ortName && (
                  <div className="flex items-start gap-sm">
                    <dt className="sr-only">Ort</dt>
                    <PinIcon className="mt-[3px] size-5 shrink-0 text-primary" />
                    <dd>{r.ortName}</dd>
                  </div>
                )}
                <div className="flex items-start gap-sm">
                  <dt className="sr-only">Umfang</dt>
                  <LayersIcon className="mt-[3px] size-5 shrink-0 text-primary" />
                  <dd>{r.umfang}</dd>
                </div>
                {r.dauer && (
                  <div className="flex items-start gap-sm">
                    <dt className="sr-only">Dauer</dt>
                    <ClockIcon className="mt-[3px] size-5 shrink-0 text-primary" />
                    <dd>Dauer: {r.dauer}</dd>
                  </div>
                )}
              </dl>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
