import type { TourType } from "@/types/tour";

/**
 * Unlocalized route paths. Render them with `<LocaleLink>` (or pass them
 * through `localizePath`) so the active locale is prefixed automatically.
 */
export const routes = {
  home: "/",
  destinations: "/destinations",
  destination: (slug: string) => `/destinations/${slug}`,
  tours: "/tours",
  toursByType: (type: TourType) => `/tours?type=${type}`,
  tour: (slug: string) => `/tours/${slug}`,
  experiences: "/experiences",
  art: "/art",
  shop: "/shop",
  hunting: "/hunting-shooting",
  guestHouse: "/guest-house",
  festivals: "/festivals",
  gallery: "/gallery",
  journal: "/journal",
  journalPost: (slug: string) => `/journal/${slug}`,
  travelInformation: "/travel-information",
  about: "/about",
  contact: "/contact",
  tourInquiry: (slug: string, departureId?: string) =>
    `/contact?tour=${slug}${departureId ? `&departure=${departureId}` : ""}`,
  faq: "/faq",
  tripPlanner: "/trip-planner",
  /** The Journey Builder: pick places on a map, get a checked route and a quote request. */
  buildTrip: "/build-your-trip",
  explore: "/explore",
  bookingTerms: "/booking-terms",
  privacy: "/privacy",
  stays: "/stays",
  transfers: "/transfers",
  /** A self-drive vehicle (src/data/rental.ts). */
  rentalVehicle: (slug: string) => `/transfers/self-drive/${slug}`,
  partners: "/partners",
  partner: (slug: string) => `/partners/${slug}`,
  /** Booking request page. `kind` is what is being requested; other params prefill the form. */
  book: (params: { kind: "tour" | "stay" | "transfer" | "experience"; item?: string; departure?: string; date?: string; adults?: number }) => {
    const query = new URLSearchParams({ kind: params.kind });
    if (params.item) query.set("item", params.item);
    if (params.departure) query.set("departure", params.departure);
    if (params.date) query.set("date", params.date);
    if (params.adults) query.set("adults", String(params.adults));
    return `/book?${query.toString()}`;
  },
} as const;

/** Static pages included in the sitemap. Dynamic entries are added from services. */
export const staticSitemapPaths: readonly string[] = [
  routes.home,
  routes.destinations,
  routes.tours,
  routes.buildTrip,
  routes.experiences,
  routes.hunting,
  routes.guestHouse,
  routes.festivals,
  routes.gallery,
  routes.journal,
  routes.travelInformation,
  routes.about,
  routes.contact,
  routes.faq,
  routes.tripPlanner,
  routes.explore,
  routes.stays,
  routes.transfers,
  routes.partners,
  routes.partner("steppeum-tour"),
  routes.bookingTerms,
  routes.privacy,
];
