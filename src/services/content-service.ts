import type { FaqGroup, ImageAsset } from "@/types/common";
import { siteData } from "./localized-data";
import { placePhotos } from "@/data/place-photos";
import type {
  BlogPost,
  BrandPillar,
  Experience,
  FeaturedStory,
  Festival,
  GalleryImage,
  GuestHouse,
  LegalDocument,
  SeasonGuide,
  Testimonial,
  TravelInfoSection,
} from "@/types/content";

/**
 * Editorial content service (experiences, journal, testimonials, FAQs, …).
 * In Phase 2 these map to CMS / FastAPI endpoints with the same signatures.
 */

export async function getExperiences(): Promise<Experience[]> {
  const { experiences } = await siteData();
  return experiences;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const { testimonials } = await siteData();
  return testimonials;
}

export async function getJournalPosts(limit?: number): Promise<BlogPost[]> {
  const { blogPosts } = await siteData();
  const sorted = [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return limit ? sorted.slice(0, limit) : sorted;
}

export async function getJournalPostBySlug(slug: string): Promise<BlogPost | null> {
  const { blogPosts } = await siteData();
  return blogPosts.find((post) => post.slug === slug) ?? null;
}

export async function getFaqGroups(): Promise<FaqGroup[]> {
  const { faqGroups } = await siteData();
  return faqGroups;
}

export async function getFestivals(): Promise<Festival[]> {
  const { festivals } = await siteData();
  return festivals;
}

export async function getGalleryImages(): Promise<GalleryImage[]> {
  const { galleryImages } = await siteData();
  return galleryImages;
}

export async function getSeasonGuides(): Promise<SeasonGuide[]> {
  const { seasonGuides } = await siteData();
  return seasonGuides;
}

export async function getGuestHouse(): Promise<GuestHouse> {
  const { guestHouse } = await siteData();
  return guestHouse;
}

export async function getTravelInfoSections(): Promise<TravelInfoSection[]> {
  const { travelInfoSections } = await siteData();
  return travelInfoSections;
}

export async function getBrandPillars(): Promise<BrandPillar[]> {
  const { brandPillars } = await siteData();
  return brandPillars;
}

export async function getFeaturedStory(): Promise<FeaturedStory> {
  const { featuredStory } = await siteData();
  return featuredStory;
}

export async function getLegalDocument(id: LegalDocument["id"]): Promise<LegalDocument> {
  const { legalDocuments } = await siteData();
  return legalDocuments[id];
}

/** Every registered photo with attribution, for the credits list. */
export async function getImageCredits(): Promise<ImageAsset[]> {
  const { images } = await siteData();
  return [...Object.values(images), ...placePhotos].filter((image) => "credit" in image && image.credit);
}

/** Named images used directly by page heroes. */
export async function getPageImages() {
  const { images } = await siteData();
  return {
    homeHero: images.gobiDuneHikers,
    intro: images.tereljSky,
    finalCta: images.tereljValley,
    destinationsHero: images.altaiGlacier,
    toursHero: images.gobiCamelCaravan,
    experiencesHero: images.horsesRiverCrossing,
    aboutHero: images.boyWithHorses,
    aboutStory: images.eagleHunterFamily,
    why: images.boyWithHorses,
    contactHero: images.khuvsgulOpenWater,
    galleryHero: images.gobiDuneSea,
    festivalsHero: images.naadamHorseRace,
    faqHero: images.tereljSky,
    travelInfoHero: images.centralSteppeClouds,
    tripPlannerHero: images.altaiLakeCamp,
    journalHero: images.gobiDunesWide,
    legalHero: images.easternLakeDusk,
    notFound: images.gobiDuneSea,
    journeySky: images.centralSteppeClouds,
    welcome: images.governmentPalace,
    ulaanbaatar: images.ulaanbaatarCity,
    guestHouse: images.gerInterior,
    partners: images.eagleHunterFamily,
    gobiGerCamp: images.gobiGerCamp,
    altaiCamp: images.altaiLakeCamp,
  } satisfies Record<string, ImageAsset>;
}
