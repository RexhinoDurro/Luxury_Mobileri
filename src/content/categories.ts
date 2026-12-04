import type { Locale } from "@/i18n/config";

/**
 * Product categories of Luxury Mobileri. Each one gets its own page at /[lang]/products/[slug], a
 * tile on the home and Products pages, a choice in the quote form and a filter on the Projects page.
 *
 * Only the work the store's own photos show, with at least 3 photos each (FACTS.md, MANIFEST.md):
 * kitchens (9 photos), wardrobes and hallway units (5), TV walls and shelving (5). The other items
 * on the shop banner (bedrooms, tables, mini bars, parquet laying, door fitting) have no photos yet
 * and are named in text on the Products page (dictionary `products.madeOrReady`).
 * No options, materials or FAQs: the store names none (TODO(client)).
 */
export type Text = { sq: string; en: string };
type List = { sq: string[]; en: string[] };

export type Category = {
  /** URL segment: lowercase Albanian, hyphens ("kuzhina", "dhoma-gjumi"). */
  slug: string;
  /** Plural name: tile, H1, filter chip, form choice ("Kuzhina" / "Kitchens"). */
  title: Text;
  /** Singular, for one project's caption ("Kuzhinë, Astir" / "Kitchen, Astir"). */
  item: Text;
  /** <title> and description lead: the search phrase ("Kuzhina me porosi në Tiranë"). */
  seoTitle: Text;
  /** One line under the tile (4-10 words). */
  short: Text;
  /** One or two sentences under the H1, from facts. */
  intro: Text;
  /** Tile and page-opening photo (landscape 4:3 preferred; portrait works). */
  photo: string;
  photoAlt: Text;
  /** Focal point for the crop, e.g. "50% 60%". */
  focus?: string;
  /** "You choose": what the customer picks, ONLY as the store states it. Empty hides the block. */
  options: { k: Text; v: Text }[];
  /** "What to send us": overrides the dictionary's three generic items for this category. */
  send?: List;
  /** Extra photos besides the category's projects (e.g. showroom displays of this category). */
  gallery: { src: string; alt: Text; focus?: string }[];
  /** Only questions with a known answer; fewer than 3 hides the block. */
  faqs: { q: Text; a: Text }[];
};

export const categories: Category[] = [
  {
    slug: "kuzhina",
    title: { sq: "Kuzhina", en: "Kitchens" },
    item: { sq: "Kuzhinë", en: "Kitchen" },
    seoTitle: { sq: "Kuzhina me porosi në Tiranë", en: "Made-to-order kitchens in Tirana" },
    short: { sq: "Në linjë, në formë L ose me banak, në ngjyrat që zgjidhni.", en: "Straight, L-shaped or with a breakfast bar, in the colours you choose." },
    intro: {
      sq: "Kuzhina me porosi për banesën tuaj. Nga punimet tona: kuzhina të bardha, gri dhe të zeza, me fronte në ngjyrë druri, vitrina xhami dhe ndriçim.",
      en: "Kitchens made to order for your home. From our work: white, grey and black kitchens, with wood-coloured fronts, glass display cabinets and lighting.",
    },
    photo: "/photos/projects/DK88BL2tJrE.webp",
    photoAlt: { sq: "Vitrinë e lartë xhami me ndriçim, me shishe dhe gota, pranë një kuzhine të bardhë", en: "A tall lit glass display cabinet with bottles and glasses beside a white kitchen" },
    focus: "50% 50%",
    options: [],
    // A second view of the display-cabinet kitchen (Maps photo): last in the grid, so the two
    // near-identical views do not sit side by side.
    gallery: [
      {
        src: "/photos/work/kitchen-glass-cabinet-01.webp",
        alt: { sq: "Kuzhinë e bardhë me vitrinë xhami me ndriçim, frigorifer të zi dhe sipërfaqe pune të zezë", en: "A white kitchen with a lit glass display cabinet, a black fridge and a black worktop" },
      },
    ],
    faqs: [],
  },
  {
    slug: "garderoba",
    title: { sq: "Garderoba dhe hyrje", en: "Wardrobes and hallways" },
    item: { sq: "Garderobë", en: "Wardrobe" },
    seoTitle: { sq: "Garderoba dhe mobilje hyrjeje me porosi në Tiranë", en: "Made-to-order wardrobes and hallway furniture in Tirana" },
    short: { sq: "Nga dyshemeja te tavani, me rafte, ndenjëse dhe pasqyra.", en: "Floor to ceiling, with shelves, benches and mirrors." },
    intro: {
      sq: "Garderoba për dhomën e gjumit dhe mobilje për hyrjen: dollapë deri në tavan, kamare me listela, ndenjëse dhe pasqyra me ndriçim.",
      en: "Bedroom wardrobes and hallway furniture: cabinets up to the ceiling, slatted niches, benches and lit mirrors.",
    },
    photo: "/photos/work/wardrobe-sage-09.webp",
    photoAlt: { sq: "Garderobë jeshile e zbehtë nga dyshemeja te tavani, me doreza të gjata vertikale dhe rafte të harkuara në cep", en: "A pale green floor-to-ceiling wardrobe with long vertical handles and curved corner shelves" },
    focus: "45% 50%",
    options: [],
    gallery: [],
    faqs: [],
  },
  {
    slug: "dhoma-ndenje",
    title: { sq: "Mobilje TV dhe rafte", en: "TV walls and shelving" },
    item: { sq: "Mobilje TV", en: "TV wall" },
    seoTitle: { sq: "Mobilje TV dhe rafte me porosi në Tiranë", en: "Made-to-order TV walls and shelving in Tirana" },
    short: { sq: "Mure televizori me panele, listela, vitrina dhe ndriçim.", en: "TV walls with panels, slats, display cabinets and lighting." },
    intro: {
      sq: "Mure televizori dhe rafte për dhomën e ndenjes: mobilje të varura, panele me pamje mermeri ose guri, listela, vitrina xhami dhe ndriçim.",
      en: "TV walls and shelving for the living room: floating units, marble- or stone-look panels, slats, glass display cabinets and lighting.",
    },
    photo: "/photos/work/tv-wall-stone-12.webp",
    photoAlt: { sq: "Mur televizori nën shkallë me veshje guri, ndriçim dhe mobilje të bardhë të varur", en: "A TV wall under the stairs with stone cladding, lighting and a white floating unit" },
    focus: "50% 55%",
    options: [],
    gallery: [],
    faqs: [],
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function categoryTitle(slug: string, locale: Locale) {
  return getCategory(slug)?.title[locale] ?? slug;
}
