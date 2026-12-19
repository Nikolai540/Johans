// Zentrale Firmendaten (NAP: Name, Adresse, Telefon) – übernommen von jlbauprojekte.de.

export const site = {
  name: "J&L Bauprojekte",
  legalName: "J&L Bauprojekte, Inhaber Johann Schmidt",
  owner: "Johann Schmidt",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://jlbauprojekte.de").replace(/\/$/, ""),
  phone: {
    display: "0151\u00a055450377", // geschütztes Leerzeichen: Nummer bricht nie um
    href: "tel:+4915155450377",
    e164: "+49 151 55450377",
  },
  whatsapp: "https://wa.me/4915155450377",
  instagram: "https://www.instagram.com/jl_bauprojekte/",
  email: "info@jlbauprojekte.de",
  address: {
    street: "Schmuzerstraße 6", // Schreibweise wie im Google-Unternehmensprofil Vilgertshofen
    postalCode: "86946",
    locality: "Vilgertshofen",
    region: "Bayern",
    country: "DE",
  },
  // Google-Bewertung je Profil (Stand Dezember 2026). Die Seiten zeigen zusätzlich die Live-Werte aus lib/reviews.ts.
  rating: { value: "4,8", count: 40 },
  geo: { latitude: 47.9497, longitude: 10.9147 }, // Vilgertshofen
  // Zweiter Standort (Koordinaten: OpenStreetMap)
  branch: {
    label: "Standort Landsberg am Lech",
    street: "Max-Planck-Straße 13",
    postalCode: "86899",
    locality: "Landsberg am Lech",
    geo: { latitude: 48.0623, longitude: 10.8566 },
    rating: { value: "5,0", count: 27 },
  },
  proof: { years: 7, projects: 270 },
  hours: [
    { label: "Montag – Freitag", value: "8:00 – 20:00", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "20:00" },
    { label: "Samstag", value: "8:00 – 17:00", days: ["Saturday"], opens: "08:00", closes: "17:00" },
    { label: "Sonntag", value: "geschlossen" },
  ],
} as const;

/** Ein Satz, wer wir sind: Einstieg der Kurzfassungs-Fragen auf den Hauptleistungsseiten (zitierfähig für KI-Antworten) */
export const whoWeAre = `${site.name} aus ${site.address.locality} mit Standort in ${site.branch.locality}, Inhaber ${site.owner}, ${site.proof.years} Jahre Erfahrung und über ${site.proof.projects} abgeschlossene Projekte.`;

const route = (destination: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;

/** Beide Standorte für Karte und Adressen; der Link öffnet die Routenplanung (auf dem Handy in der Karten-App) */
export const locations = [
  {
    id: "landsberg",
    // Eigene Startseite je Standort, damit beide Orte in der Google-Suche eine passende Seite haben
    home: "/",
    town: site.branch.locality,
    label: site.branch.label,
    lines: [site.branch.street, `${site.branch.postalCode} ${site.branch.locality}`],
    lat: site.branch.geo.latitude,
    lng: site.branch.geo.longitude,
    route: route(`${site.branch.street}, ${site.branch.postalCode} ${site.branch.locality}`),
  },
  {
    id: "vilgertshofen",
    home: "/vilgertshofen/",
    town: site.address.locality,
    label: `Firmensitz ${site.address.locality}`,
    lines: [site.address.street, `${site.address.postalCode} ${site.address.locality}`].filter(Boolean),
    lat: site.geo.latitude,
    lng: site.geo.longitude,
    // Ohne Straße (PLATZHALTER in site.address) führt die Route zu den Koordinaten
    route: route(site.address.street ? `${site.address.street}, ${site.address.postalCode} ${site.address.locality}` : `${site.geo.latitude},${site.geo.longitude}`),
  },
] as const;

export type LocationId = (typeof locations)[number]["id"];
export const locationById = (id: LocationId) => locations.find((l) => l.id === id)!;

/** Leistungsseiten (Entkernung und Entrümpelung mit den URLs der bisherigen Website) */
export const pages = {
  entkernung: { href: "/entkernung-abbruch-rueckbau/", label: "Entkernung", full: "Entkernung, Abbruch & Rückbau" },
  entruempelung: { href: "/entruempelung-haushaltsaufloesung/", label: "Entrümpelung", full: "Entrümpelung & Haushaltsauflösung" },
  renovierung: { href: "/renovierung/", label: "Renovierung", full: "Renovierung: Trockenbau, Böden & Umzug" },
  schadstoffe: { href: "/schadstoffe/", label: "Schadstoffe", full: "Schadstoffsanierung: Asbest, KMF & PAK" },
} as const;

export const aboutPage = { href: "/ueber-uns/", label: "Über uns" } as const;
export const pricesPage = { href: "/preise/", label: "Preise" } as const;

/** Einzugsgebiet in der Reihenfolge, in der es auf der Website genannt wird */
export const catchment = [
  "Landsberg am Lech",
  "Kaufering",
  "Buchloe",
  "Ammersee-Region",
  "Mindelheim",
  "Augsburg",
  "Schongau",
  "Allgäu",
  "Fürstenfeldbruck"
] as const;

/** Leistungen, in der Kopfzeile als Aufklappmenü */
export const serviceNav = [
  { href: pages.entkernung.href, label: pages.entkernung.label },
  { href: pages.entruempelung.href, label: pages.entruempelung.label },
  { href: pages.renovierung.href, label: pages.renovierung.label },
  { href: pages.schadstoffe.href, label: pages.schadstoffe.label },
  { href: "/containerdienst/", label: "Container" },
  { href: pricesPage.href, label: pricesPage.label },
] as const;

export const nav = [
  { href: "/#einsatzgebiet", label: "Einsatzgebiet" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#kontakt", label: "Kontakt" },
  { href: "/referenzen/", label: "Referenzen" },
  { href: aboutPage.href, label: aboutPage.label },
] as const;
