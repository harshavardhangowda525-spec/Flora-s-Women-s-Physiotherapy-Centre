import { services } from "@/lib/content";
import { links, site, siteUrl } from "@/lib/site";

/**
 * Google does not allow a business to mark up its own Google rating on its own
 * site, so the rating is deliberately left out here.
 */
export function StructuredData() {
  const confirmed = services.filter((service) => service.confirmed);
  const data = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": `${siteUrl}/#clinic`,
    name: site.name,
    url: siteUrl,
    image: `${siteUrl}/opengraph-image.jpg`,
    telephone: site.phoneE164,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postcode,
      addressCountry: site.address.country,
    },
    hasMap: links.listing,
    areaServed: { "@type": "City", name: site.address.city },
    ...(confirmed.length > 0 && {
      makesOffer: confirmed.map(({ title, description }) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: title, description },
      })),
    }),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
