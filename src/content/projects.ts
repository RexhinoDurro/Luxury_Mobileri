import type { Text } from "./categories";

/**
 * Luxury Mobileri's own jobs, one entry per post or Maps photo, best first and categories mixed.
 * They feed the Projects page (tiles + a filter per category), the home "Recent work" (first 6)
 * and the gallery on each category page (all photos of that category's projects).
 * Sources (photos/MANIFEST.md): 4 Instagram photo posts (@luxurymobileri, dated) and the owner's
 * uploads on the Google Maps listing (no date, no link per photo). No post names a place, so
 * `area` is null everywhere. No 3D renders.
 */
export type Project = {
  /**
   * The caption under the tile (what it is, in a few words). Without it the caption is the
   * category's singular `item`. Added for this store: its categories group different pieces.
   */
  title?: Text;
  photos: string[];
  alt: Text[];
  category: string;
  area: Text | null;
  date: Text | null;
  href: string | null;
  source: "instagram" | "facebook" | "tiktok" | null;
  render?: boolean;
  /** Focal point of the cover for the tile crop, e.g. "50% 30%". */
  focus?: string;
};

export const projects: Project[] = [
  {
    title: { sq: "Kuzhinë me banak", en: "Kitchen with a breakfast bar" },
    photos: ["/photos/work/kitchen-bar-04.webp"],
    alt: [
      { sq: "Kuzhinë e bardhë me banak në ngjyrë druri, pllaka me damarë mermeri dhe tri llamba të varura", en: "A white kitchen with a wood-coloured breakfast bar, a marble-look backsplash and three pendant lights" },
    ],
    category: "kuzhina",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "50% 60%",
  },
  {
    title: { sq: "Pasqyrë me listela dhe ndriçim", en: "Lit mirror on a slatted wall" },
    photos: ["/photos/projects/GM-46.webp"],
    alt: [
      { sq: "Pasqyrë e gjatë me ndriçim mbi një mur me listela, në korridorin e një banese", en: "A tall lit mirror on a slatted wall in the hallway of a flat" },
    ],
    category: "garderoba",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "50% 50%",
  },
  {
    title: { sq: "Mobilje TV me vitrinë", en: "TV wall with a display cabinet" },
    photos: ["/photos/projects/GM-03.webp"],
    alt: [
      { sq: "Mur televizori me panel me pamje mermeri, ndriçim rreth tij dhe vitrinë xhami me ndriçim", en: "A TV wall with a marble-look panel, lighting around it and a lit glass display cabinet" },
    ],
    category: "dhoma-ndenje",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "50% 30%",
  },
  {
    title: { sq: "Kuzhinë e bardhë pa doreza", en: "White handleless kitchen" },
    photos: ["/photos/projects/CyLzGo8NDyU.webp"],
    alt: [
      { sq: "Kuzhinë e bardhë në linjë pa doreza, me raft të hapur në ngjyrë druri dhe furrën e mikrovalën në kolonë", en: "A straight white handleless kitchen with an open wood-coloured shelf unit and the oven and microwave in a tall unit" },
    ],
    category: "kuzhina",
    area: null,
    date: { sq: "Tetor 2023", en: "October 2023" },
    href: "https://www.instagram.com/p/CyLzGo8NDyU/",
    source: "instagram",
    focus: "30% 50%",
  },
  {
    title: { sq: "Garderobë hyrjeje me ndenjëse", en: "Hallway wardrobe with a bench" },
    photos: ["/photos/projects/C0J9ujZtpVg.webp"],
    alt: [
      { sq: "Garderobë e bardhë në hyrje me ndenjëse dhe kamare me listela të errëta", en: "A white hallway wardrobe with a bench and a niche with dark slats" },
    ],
    category: "garderoba",
    area: null,
    date: { sq: "Nëntor 2023", en: "November 2023" },
    href: "https://www.instagram.com/p/C0J9ujZtpVg/",
    source: "instagram",
    focus: "50% 55%",
  },
  {
    title: { sq: "Mur TV me rafte druri", en: "TV wall with wooden shelves" },
    photos: ["/photos/work/tv-shelves-13.webp"],
    alt: [
      { sq: "Mur i bardhë televizori me rafte të varura në ngjyrë druri dhe dollap poshtë tyre", en: "A white TV wall with floating wood-coloured shelves and a cabinet below them" },
    ],
    category: "dhoma-ndenje",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "50% 50%",
  },
  {
    title: { sq: "Kuzhinë me vitrinë xhami", en: "Kitchen with a glass display cabinet" },
    photos: ["/photos/projects/DK88BL2tJrE.webp"],
    alt: [
      { sq: "Vitrinë e lartë xhami me ndriçim, me shishe dhe gota, pranë një kuzhine të bardhë", en: "A tall lit glass display cabinet with bottles and glasses beside a white kitchen" },
    ],
    category: "kuzhina",
    area: null,
    date: { sq: "Qershor 2025", en: "June 2025" },
    href: "https://www.instagram.com/p/DK88BL2tJrE/",
    source: "instagram",
    focus: "50% 55%",
  },
  {
    title: { sq: "Garderobë jeshile", en: "Sage-green wardrobe" },
    photos: ["/photos/work/wardrobe-sage-09.webp"],
    alt: [
      { sq: "Garderobë jeshile e zbehtë nga dyshemeja te tavani, me doreza të gjata vertikale dhe rafte të harkuara në cep", en: "A pale green floor-to-ceiling wardrobe with long vertical handles and curved corner shelves" },
    ],
    category: "garderoba",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "45% 50%",
  },
  {
    title: { sq: "Mur TV me gur dekorativ", en: "TV wall with stone cladding" },
    photos: ["/photos/work/tv-wall-stone-12.webp"],
    alt: [
      { sq: "Mur televizori nën shkallë me veshje guri, ndriçim dhe mobilje të bardhë të varur", en: "A TV wall under the stairs with stone cladding, lighting and a white floating unit" },
    ],
    category: "dhoma-ndenje",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "50% 55%",
  },
  {
    title: { sq: "Kuzhinë e zezë me dru", en: "Black and wood kitchen" },
    photos: ["/photos/projects/GM-18.webp"],
    alt: [
      { sq: "Kuzhinë me dollapë të zinj, dollapë të sipërm në ngjyrë druri dhe ndriçim nën ta", en: "A kitchen with black cabinets, wood-coloured wall units and lighting beneath them" },
    ],
    category: "kuzhina",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "55% 50%",
  },
  {
    title: { sq: "Garderobë gri me raft druri", en: "Grey wardrobe with a wood shelf unit" },
    photos: ["/photos/work/wardrobe-grey-08.webp"],
    alt: [
      { sq: "Garderobë gri nga dyshemeja te tavani me raft të hapur në ngjyrë druri dhe vend për televizor", en: "A grey floor-to-ceiling wardrobe with an open wood-coloured shelf unit and a niche for a TV" },
    ],
    category: "garderoba",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "50% 50%",
  },
  {
    title: { sq: "Mur TV me listela", en: "Slatted TV wall" },
    photos: ["/photos/projects/GM-29.webp"],
    alt: [
      { sq: "Mur me panel të errët me pamje mermeri, listela në ngjyrë druri, vitrinë xhami me shishe dhe mobilje të bardhë të varur", en: "A wall with a dark marble-look panel, wood-coloured slats, a glass cabinet with bottles and a white floating unit" },
    ],
    category: "dhoma-ndenje",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "50% 45%",
  },
  {
    title: { sq: "Kuzhinë e errët me dru", en: "Dark kitchen with wood" },
    photos: ["/photos/projects/CmLsCLQsxgU.webp"],
    alt: [
      { sq: "Kuzhinë me dollapë të errët, dollapë të sipërm në ngjyrë druri dhe ndriçim mbi sipërfaqen e punës", en: "A kitchen with dark cabinets, wood-coloured wall units and lighting over the worktop" },
    ],
    category: "kuzhina",
    area: null,
    date: { sq: "Dhjetor 2022", en: "December 2022" },
    href: "https://www.instagram.com/p/CmLsCLQsxgU/",
    source: "instagram",
    focus: "55% 50%",
  },
  {
    title: { sq: "Mobilje hyrjeje me listela", en: "Hallway unit with wood slats" },
    photos: ["/photos/work/hall-unit-slats-07.webp"],
    alt: [
      { sq: "Mobilje e bardhë hyrjeje me kamare në ngjyrë druri me listela, rafte të hapura dhe ndenjëse", en: "A white hallway unit with a wood-coloured slatted niche, open shelves and a bench" },
    ],
    category: "garderoba",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "50% 55%",
  },
  {
    title: { sq: "Mur me rafte dhe tavolinë pune", en: "Shelving wall with a desk" },
    photos: ["/photos/work/shelving-wall-06.webp"],
    alt: [
      { sq: "Mur me rafte gri me kornizë në ngjyrë druri, dollapë poshtë dhe tavolinë pune", en: "A grey shelving wall with a wood-coloured frame, cabinets below and a desk" },
    ],
    category: "dhoma-ndenje",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "55% 45%",
  },
  {
    title: { sq: "Kuzhinë në formë L", en: "L-shaped kitchen" },
    photos: ["/photos/work/kitchen-yellow-05.webp"],
    alt: [
      { sq: "Kuzhinë e bardhë në formë L me pllaka të verdha me damarë dhe frigorifer të errët", en: "A white L-shaped kitchen with a yellow veined backsplash and a dark fridge" },
    ],
    category: "kuzhina",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "55% 55%",
  },
  {
    title: { sq: "Kuzhinë gri me tavolinë", en: "Grey kitchen with a dining table" },
    photos: ["/photos/work/kitchen-dining-03.webp"],
    alt: [
      { sq: "Kuzhinë gri e errët në formë L me sipërfaqe pune në ngjyrë druri, pllaka me damarë mermeri dhe tavolinë me karrige të bardha", en: "A dark grey L-shaped kitchen with a wood-coloured worktop, a marble-look backsplash and a table with white chairs" },
    ],
    category: "kuzhina",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "50% 55%",
  },
  {
    title: { sq: "Kuzhinë e bardhë në formë L", en: "White L-shaped kitchen" },
    photos: ["/photos/work/kitchen-white-02.webp"],
    alt: [
      { sq: "Kuzhinë e bardhë në formë L me sipërfaqe pune të errët, pllaka me damarë mermeri dhe frigorifer inoks", en: "A white L-shaped kitchen with a dark worktop, a marble-look backsplash and a stainless steel fridge" },
    ],
    category: "kuzhina",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "50% 55%",
  },
];

export function projectsFor(category: string) {
  return projects.filter((p) => p.category === category);
}
