import type { Bi } from "@/content/types";

/**
 * A few real Steppeum tours, shown on the Learn homepage with a link through to steppeum.com.
 * Copied from the main site (src/data/tours.ts and its mn translations); keep titles, lengths
 * and "from" prices in step with it. The photos are openly licensed (Wikimedia Commons) and
 * their credit must stay visible wherever they are shown.
 */
export interface TourTeaser {
  slug: string;
  title: Bi;
  tagline: Bi;
  region: Bi;
  days: number;
  priceFrom: string;
  image: string;
  alt: string;
  credit: { author: string; license: string; url: string };
}

export const TOURS: TourTeaser[] = [
  {
    slug: "gobi-desert-expedition",
    title: { en: "Gobi Desert Expedition", mn: "Говийн экспедиц" },
    tagline: { en: "Eight days between singing dunes and burning cliffs.", mn: "Дуулдаг элс, улаан хадны дунд найман өдөр." },
    region: { en: "Gobi Desert", mn: "Говь" },
    days: 8,
    priceFrom: "$1,890",
    image: "/images/tours/gobi-dunes.jpg",
    alt: "Golden sand dunes of Khongoryn Els beneath the dark ridges of the Gobi-Altai range",
    credit: { author: "Bernard Gagnon", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Khongoryn_Els_04.jpg" },
  },
  {
    slug: "nomadic-heart-of-mongolia",
    title: { en: "Nomadic Heart of Mongolia", mn: "Монголын нүүдэлчдийн зүрх" },
    tagline: { en: "Ten days in the rolling green heartland of the herders.", mn: "Малчдын ногоон долгиот нутагт арван өдөр." },
    region: { en: "Central Mongolia & Orkhon Valley", mn: "Төв Монгол ба Орхоны хөндий" },
    days: 10,
    priceFrom: "$2,650",
    image: "/images/riders-steppe.jpg",
    alt: "Two riders on horseback crossing a green steppe valley with rolling hills behind",
    credit: {
      author: "Marcin Konsek",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:Je%C5%BAd%C5%BAcy_na_stepie_przed_rozpocz%C4%99ciem_lokalnego_festiwalu_Naadam_(01).jpg",
    },
  },
  {
    slug: "altai-eagle-hunters-journey",
    title: { en: "Altai Eagle Hunters Journey", mn: "Алтайн бүргэдчдийн аялал" },
    tagline: { en: "Golden eagles, glaciers and Kazakh hospitality in the far west.", mn: "Алс баруунд алтан бүргэд, мөсөн гол, казах зочломтгой зан." },
    region: { en: "Altai Mountains", mn: "Алтайн нуруу" },
    days: 11,
    priceFrom: "$3,280",
    image: "/images/tours/eagle-hunter.jpg",
    alt: "A Kazakh eagle hunter in traditional fur clothing holding his golden eagle inside a ger",
    credit: {
      author: "Bfreeproductions",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:Eagle_hunter_with_his_Golden_Eagle_in_remote_Western_Mongolia,_2022-4.jpg",
    },
  },
];

/** The tours pages on the main site, in the visitor's language. */
export function toursUrl(mainSite: string, locale: string, slug?: string) {
  return `${mainSite}/${locale === "mn" ? "mn" : "en"}/tours${slug ? `/${slug}` : ""}`;
}
