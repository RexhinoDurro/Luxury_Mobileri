import type { Text } from "./categories";

/**
 * Photos that are not category or project photos, in one place: Luxury Mobileri's own photos
 * (Google Maps owner uploads, Instagram posts; photos/MANIFEST.md). No stock photos.
 * Components read the real pixel size from src/content/photo-sizes.json and pick the frame
 * (4:3 for landscape, 4:5 for portrait). Never used wider than the file.
 */
export type Photo = { src: string; alt: Text; focus?: string };

/** Home opening (`config.hero` = "split"): the sharpest finished room, landscape 1600x1200. */
export const hero = {
  photo: {
    src: "/photos/projects/GM-18.webp",
    alt: { sq: "Kuzhinë me dollapë të zinj, dollapë të sipërm në ngjyrë druri dhe ndriçim nën ta", en: "A kitchen with black cabinets, wood-coloured wall units and lighting beneath them" },
    focus: "50% 50%",
  } as Photo,
  /** The category the photo shows: the caption under it links there. */
  category: "kuzhina" as string | null,
  /** "portraits" variant only (not used): three upright photos of the same shape. */
  portraits: [
    { src: "/photos/projects/DK88BL2tJrE.webp", alt: { sq: "Vitrinë e lartë xhami me ndriçim pranë një kuzhine të bardhë", en: "A tall lit glass display cabinet beside a white kitchen" } },
    { src: "/photos/work/wardrobe-sage-09.webp", alt: { sq: "Garderobë jeshile e zbehtë nga dyshemeja te tavani", en: "A pale green floor-to-ceiling wardrobe" } },
    { src: "/photos/work/tv-wall-stone-12.webp", alt: { sq: "Mur televizori me veshje guri dhe mobilje të bardhë të varur", en: "A TV wall with stone cladding and a white floating unit" } },
  ] as Photo[],
};

/** The shop. */
export const shop = {
  /** The shop window with the banner (portrait, 4:5 frame): showroom block on home and About. */
  front: {
    src: "/photos/shop/shopfront-banner-01.webp",
    alt: {
      sq: "Vitrina e dyqanit me tabelën blu e të verdhë «Luxury Mobileri», numrin e telefonit dhe listën e punimeve",
      en: "The shop window with the blue and yellow “Luxury Mobileri” banner, the phone number and the list of work",
    },
    focus: "50% 35%",
  } as Photo,
  /** TODO(client): no photos of the shop inside yet; empty hides the row on About. */
  showroom: [] as Photo[],
  /** One workshop photo only (used on How we work, step 3); a row needs 3, so empty here. */
  workshop: [] as Photo[],
};

/** Photo per process step on the How-we-work page (same order as `process.steps`); null = text only. */
export const processPhotos: (Photo | null)[] = [
  null,
  null,
  {
    src: "/photos/work/workshop-desk-14.webp",
    alt: { sq: "Tavolinë pune me sirtarë në ngjyrë druri, gjatë prodhimit në punishte", en: "A wood-coloured desk with drawers being made in the workshop" },
    focus: "50% 55%",
  },
  null,
];

/** True when a photo is a stock placeholder (drives the "illustrative" notes). */
export function isStock(src: string) {
  return src.includes("/stock/");
}
