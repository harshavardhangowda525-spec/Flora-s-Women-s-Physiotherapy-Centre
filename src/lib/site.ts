/** Business facts supplied by the clinic. Change them here and the whole site follows. */
export const site = {
  name: "Flora’s Women’s Physiotherapy Centre",
  phoneDisplay: "+91 81977 00239",
  phoneE164: "+918197700239",
  address: {
    lines: [
      "First Floor, Star Dental Clinic",
      "55, 17th A Main Road",
      "HAL 2nd Stage, Indiranagar",
      "Bengaluru, Karnataka 560008",
    ],
    street:
      "First Floor, Star Dental Clinic, 55, 17th A Main Road, HAL 2nd Stage, Indiranagar",
    city: "Bengaluru",
    region: "Karnataka",
    postcode: "560008",
    country: "IN",
  },
  google: {
    rating: "5.0",
    reviewCount: 1,
    /**
     * Paste the reviewer's exact words and name from Google to show the quote.
     * While these are null the section shows the rating only.
     */
    reviewText: null as string | null,
    reviewAuthor: null as string | null,
  },
} as const;

const mapsQuery = encodeURIComponent(
  `Flora's Women's Physiotherapy Centre, ${site.address.street}, ${site.address.city} ${site.address.postcode}`,
);

export const links = {
  call: `tel:${site.phoneE164}`,
  whatsapp: (message: string) =>
    `https://wa.me/${site.phoneE164.replace("+", "")}?text=${encodeURIComponent(message)}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
  listing: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  mapEmbed: `https://www.google.com/maps?q=${mapsQuery}&z=16&output=embed`,
};

export const whatsappGreeting =
  "Hello, I found your website and would like to ask about an appointment.";

/** The public address. Change it here when the clinic's own domain is connected. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://floras-physiotherapy.infinitywebandapps.workers.dev";

export const navigation = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "journey", label: "Your journey" },
  { id: "gallery", label: "Gallery" },
  { id: "visit", label: "Visit" },
];
