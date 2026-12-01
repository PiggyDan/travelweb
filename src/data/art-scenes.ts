import type { images } from "./images";

/**
 * Scenes a customer can choose for a painting made to order (steppeum.com/art, art.steppeum.com).
 *
 * The photographs only show the SCENE; they are never presented as the artist's work. Only CC0 or
 * public-domain photos are used here: a painting made from a CC BY-SA photo would itself have to
 * carry the photographer's credit and the same licence. Credits still show under each photo.
 */
export interface ArtScene {
  slug: string;
  title: string;
  image: keyof typeof images;
}

export const artScenes: ArtScene[] = [
  { slug: "singing-dunes", title: "The singing dunes of Khongoryn Els", image: "gobiDunes" },
  { slug: "camel-caravan", title: "A camel caravan crossing the Gobi", image: "gobiCamelCaravan" },
  { slug: "bactrian-camels", title: "Bactrian camels at rest", image: "gobiCamelsGrazing" },
  { slug: "naadam-horse-race", title: "The Naadam horse race", image: "naadamHorseRace" },
  { slug: "naadam-wrestlers", title: "Wrestlers' eagle dance at Naadam", image: "naadamWrestlers" },
  { slug: "naadam-musicians", title: "Musicians in white deel", image: "naadamMusicians" },
  { slug: "lake-khuvsgul", title: "The shore of Lake Khuvsgul", image: "khuvsgulShore" },
  { slug: "gers-by-the-forest", title: "Gers between forest and lake", image: "khuvsgulGerCamp" },
  { slug: "orkhon-waterfall", title: "The Orkhon waterfall", image: "orkhonWaterfall" },
  { slug: "erdene-zuu", title: "Erdene Zuu monastery", image: "erdeneZuuTemple" },
  { slug: "turtle-rock", title: "Turtle Rock, Terelj", image: "tereljTurtleRock" },
  { slug: "winter-larch-forest", title: "Snow in the larch forest", image: "winterForest" },
];

/** Sizes offered; the price is quoted per piece once the artist confirms. */
export const artSizes = ["Small (about 30 × 40 cm)", "Medium (about 50 × 70 cm)", "Large (about 70 × 100 cm)", "Not sure — please advise"] as const;
