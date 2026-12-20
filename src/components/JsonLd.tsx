import { company } from "@/data/company";
import { services } from "@/data/services";
import { SITE_URL } from "@/lib/site";

/** Données structurées LocalBusiness / GeneralContractor (aucune donnée inventée : pas d'avis, pas de note). */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["GeneralContractor", "LocalBusiness"],
    "@id": `${SITE_URL}/#entreprise`,
    name: company.fullName,
    alternateName: company.name,
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image`,
    email: company.email,
    telephone: company.phones[0].tel,
    contactPoint: company.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.tel,
      contactType: "customer service",
      areaServed: "CI",
      availableLanguage: "French",
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      addressLocality: company.address.locality,
      addressCountry: company.address.countryCode,
    },
    areaServed: [
      { "@type": "City", name: "Abidjan" },
      { "@type": "AdministrativeArea", name: "Abidjan et environs" },
    ],
    sameAs: [company.social.facebook, company.social.tiktok].filter(Boolean),
    knowsAbout: ["Construction", "Travaux publics", "Génie civil", "Rénovation", "Études techniques"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Prestations BTP",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.pitch },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      // `<` échappé pour éviter toute fermeture prématurée de la balise script.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
