import { profiles, site } from "@/lib/site-data";

export function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    name: site.name,
    alternateName: site.legalName,
    url: site.baseUrl,
    description: site.searchDescription,
    telephone: site.contact.phone,
    email: site.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Brgy. Tubod",
      addressLocality: "San Juan",
      addressRegion: "Siquijor",
      addressCountry: "PH",
    },
    geo: { "@type": "GeoCoordinates", ...site.location.geo },
    hasMap: site.contact.googleMaps,
    sameAs: [profiles.instagram, profiles.facebook, profiles.molchanovsSchool, site.contact.googleMaps],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
