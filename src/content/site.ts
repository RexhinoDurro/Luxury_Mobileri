/**
 * Business facts in one place: Luxury Mobileri, Astir, Tiranë.
 * Sources (read 4 Dec 2026, /home/claude/mobileri/luxury/FACTS.md): the Google Maps listing,
 * the shop banner in a Maps photo, and Instagram @luxurymobileri.
 * Unknown values stay null: null hides them everywhere (never guess a fact).
 */
export type SocialId = "instagram" | "facebook" | "tiktok" | "pinterest" | "youtube" | "x" | "threads";

export const site = {
  /** The name on the shop banner. */
  name: "Luxury Mobileri",
  /** The name on Google Maps (same). */
  legalName: "Luxury Mobileri",

  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://luxurymobileri.direktmarketing.dev",

  contact: {
    // Google Maps; the banner shows the same number with a WhatsApp icon.
    phoneDisplay: "+355 69 538 3301",
    phoneHref: "tel:+355695383301",
    whatsapp: "355695383301",
    // TODO(client): no public email found.
    email: null as string | null,
  },

  address: {
    street: "Rruga Kristo Pano",
    /** Neighbourhood, as on Google Maps. */
    area: "Astir" as string | null,
    city: "Tiranë",
    postalCode: null as string | null,
    country: "AL",
    // The pin of the Maps listing (plus code 8QHM+79 Tiranë).
    lat: 41.3281773,
    lng: 19.7833884,
  },

  /**
   * TODO(client): opening hours. Google Maps lists none, so the site shows no hours anywhere
   * (empty list = hidden; the page asks visitors to call before they come).
   */
  hours: [] as { days: string[]; opens: string; closes: string }[],

  /**
   * Google Maps: 5.0 from 2 ratings (no texts), read 4 Dec 2026. Too few to show: the hero line
   * shows a rating only from 10 reviews up, and there are no review texts to quote.
   */
  google: {
    rating: 5.0 as number | null,
    reviewCount: 2 as number | null,
    mapsUrl: "https://www.google.com/maps/place/data=!4m2!3m1!1s0x135031c93715fdd5:0xef95f6ca0d9f75cd",
    embedUrl: "https://www.google.com/maps?q=41.3281773,19.7833884&z=16&output=embed",
  },

  /**
   * Only accounts confirmed in FACTS.md. TODO(client): the banner shows a Facebook icon
   * "Luxury Mobileri", but no matching page was found; add it when the client sends the link.
   */
  socials: [
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/luxurymobileri/", handle: "@luxurymobileri" },
  ] as { id: SocialId; label: string; href: string; handle: string }[],

  // TODO(client): NIPT.
  registration: null as string | null,
};

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.contact.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}

export function social(id: SocialId) {
  return site.socials.find((s) => s.id === id) ?? null;
}

/** Street, area and city on one line. */
export function addressLine() {
  return [site.address.street, site.address.area, site.address.city].filter(Boolean).join(", ");
}
