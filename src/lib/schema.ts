// Site-wide structured data. Every page links back to these @ids, so search
// engines and AI assistants see one consistent entity for 7CODE.
import { site } from "@/lib/site";
import { services } from "@/lib/services";

export const ids = {
  org: `${site.url}/#organization`,
  website: `${site.url}/#website`,
  founder: `${site.url}/about#founder`,
  cofounder: `${site.url}/about#cofounder`,
  logo: `${site.url}/#logo`,
};

// Spellings people type into Google for the brand.
const brandNames = ["7codedigital", "7CODE Digital", "7code digital", "7code.digital"];

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ids.org,
    name: site.name,
    alternateName: brandNames,
    url: site.url,
    slogan: site.tagline,
    description: site.description,
    logo: { "@type": "ImageObject", "@id": ids.logo, url: `${site.url}/icon.svg`, caption: site.name },
    image: `${site.url}/opengraph-image`,
    founder: [
      { "@type": "Person", "@id": ids.founder, name: site.founder.name, jobTitle: site.founder.role, image: `${site.url}${site.founder.photo}`, url: `${site.url}/about`, sameAs: [site.founder.linkedin, site.founder.upwork] },
      { "@type": "Person", "@id": ids.cofounder, name: site.cofounder.name, jobTitle: site.cofounder.role },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: "PK",
    },
    ...(site.contact.email ? { email: site.contact.email } : {}),
    areaServed: site.location.markets.map((name) => ({ "@type": "Country", name })),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: site.contact.phoneUae,
        availableLanguage: ["English", "Urdu"],
        areaServed: ["AE", "OM", "SA"],
        ...(site.contact.email ? { email: site.contact.email } : {}),
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: site.contact.phonePk,
        availableLanguage: ["English", "Urdu"],
        areaServed: ["PK", "GB", "US"],
        ...(site.contact.email ? { email: site.contact.email } : {}),
      },
    ],
    knowsAbout: [
      "Custom software development",
      "SaaS development",
      "AI agent development",
      "Web development",
      "Next.js",
      "Laravel",
      "Shopify",
      "WordPress",
      "Mobile app development",
      "Search engine optimisation",
      "Answer engine optimisation",
      "Generative engine optimisation",
      "UI/UX design",
      "AI automation",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: `${site.url}/services/${s.slug}` },
      })),
    },
    sameAs: [site.social.linkedin, site.social.instagram, site.social.github],
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": ids.website,
    url: site.url,
    name: site.name,
    alternateName: brandNames,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": ids.org },
  };
}
