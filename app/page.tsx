import type { Metadata } from "next";

import { HomePage } from "@/components/HomePage";

// Titel und Beschreibung kommen aus dem Layout. Den Canonical setzt jede Seite selbst,
// damit eine Seite ohne eigene Angabe nicht auf die Startseite zeigt.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <HomePage location="landsberg" />;
}
