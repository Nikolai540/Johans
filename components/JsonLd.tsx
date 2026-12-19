import { places, serviceOrder, services } from "@/lib/content";
import { catchment, locationById, site } from "@/lib/site";

export const businessId = `${site.url}/#business`;
export const branchId = `${site.url}/#standort-landsberg`;

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const graph = Array.isArray(data) ? data : [data];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** LocalBusiness + WebSite – auf jeder Seite (layout.tsx) */
export function businessGraph() {
  const address: Record<string, string> = {
    "@type": "PostalAddress",
    postalCode: site.address.postalCode,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  };
  if (site.address.street) address.streetAddress = site.address.street;

  return [
    {
      "@type": ["GeneralContractor", "LocalBusiness"],
      "@id": businessId,
      name: site.name,
      legalName: site.legalName,
      founder: { "@type": "Person", name: site.owner },
      subOrganization: { "@id": branchId },
      // Jeder Standort verweist auf seine eigene Startseite
      url: `${site.url}${locationById("vilgertshofen").home}`,
      hasMap: mapUrl(site.address.street, site.address.postalCode, site.address.locality),
      telephone: site.phone.e164,
      email: site.email,
      image: `${site.url}/images/allgemein/landsberg-lechwehr.jpg`,
      logo: `${site.url}/logo.svg`,
      // Profile in sozialen Netzwerken, damit Google sie dem Unternehmen zuordnet
      sameAs: [site.instagram],
      description:
        "Entkernung, Abbruch und Rückbau, Entrümpelung, Haushaltsauflösung, Asbestsanierung nach TRGS 519, Container und Entsorgung sowie Renovierung mit Trockenbau, Bodenverlegung und Umzügen. Festpreis nach kostenloser Besichtigung. Firmensitz in Vilgertshofen, Standort in Landsberg am Lech.",
      priceRange: "€€",
      aggregateRating: aggregateRating(site.rating),
      address,
      geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
      areaServed: areaServed(),
      openingHoursSpecification: site.hours
        .filter((h) => "opens" in h)
        .map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "days" in h ? h.days : [],
          opens: "opens" in h ? h.opens : undefined,
          closes: "closes" in h ? h.closes : undefined,
        })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Leistungen",
        itemListElement: serviceOrder.map((id) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: services[id].name, description: services[id].text },
        })),
      },
    },
    {
      "@type": ["GeneralContractor", "LocalBusiness"],
      "@id": branchId,
      name: `${site.name} – ${site.branch.label}`,
      parentOrganization: { "@id": businessId },
      priceRange: "€€",
      aggregateRating: aggregateRating(site.branch.rating),
      url: `${site.url}${locationById("landsberg").home}`,
      hasMap: mapUrl(site.branch.street, site.branch.postalCode, site.branch.locality),
      telephone: site.phone.e164,
      email: site.email,
      image: `${site.url}/images/allgemein/landsberg-lechwehr.jpg`,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.branch.street,
        postalCode: site.branch.postalCode,
        addressLocality: site.branch.locality,
        addressRegion: site.address.region,
        addressCountry: site.address.country,
      },
      geo: { "@type": "GeoCoordinates", latitude: site.branch.geo.latitude, longitude: site.branch.geo.longitude },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      inLanguage: "de-DE",
      publisher: { "@id": businessId },
    },
  ];
}

const aggregateRating = (r: { value: string; count: number }) => ({
  "@type": "AggregateRating",
  ratingValue: r.value.replace(",", "."),
  reviewCount: r.count,
  bestRating: 5,
});

const mapUrl = (...parts: string[]) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${parts.filter(Boolean).join(" ")}`)}`;

/** Einzugsgebiet für schema.org: Orte der Regionsseiten plus das weitere Gebiet */
export function areaServed() {
  const cities = [...new Set([...places, ...catchment.filter((c) => !c.includes("Region") && c !== "Allgäu")])];
  return [
    ...cities.map((name) => ({ "@type": "City", name })),
    { "@type": "Place", name: "Ammersee" },
    { "@type": "Place", name: "Allgäu" },
    { "@type": "AdministrativeArea", name: "Landkreis Landsberg am Lech" },
  ];
}

export function faqGraph(id: string, faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": id,
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
