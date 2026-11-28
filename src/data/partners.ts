import { siteConfig } from "@/lib/site-config";
import type { Partner } from "@/types/marketplace";
import { images } from "./images";

/**
 * MOCK DATA — read only through `services/partner-service.ts`.
 *
 * The only partner today is the platform's own operating team. New partners
 * are added here (and later from the database) only after an application has
 * been reviewed and approved — never as samples.
 */
export const partners: Partner[] = [
  {
    slug: "steppeum-tour",
    name: "Steppeum Tour",
    categories: ["tour_operator", "guide", "guest_house", "driver"],
    baseLocation: "Ulaanbaatar, Mongolia",
    regions: ["Gobi Desert", "Central Mongolia", "Orkhon Valley", "Khuvsgul", "Altai", "Terelj", "Eastern Mongolia"],
    languages: ["Mongolian", "English"],
    summary:
      "A Mongolia-based team of guides, drivers and trip planners running small-group, private and tailor-made journeys across the country.",
    story: [
      "Steppeum Tour plans and operates every journey on this platform today: the guides, the 4×4s and drivers, the guest house in Ulaanbaatar and the relationships with the herding families and ger camps along the way.",
      "As the platform opens to other local businesses, the same team reviews every partner before they are listed, and stays your point of contact before and during your trip.",
    ],
    image: images.ridersSteppe,
    verified: [],
    contact: { email: siteConfig.contact.email, phone: siteConfig.contact.phone },
    tourSlugs: [
      "gobi-desert-expedition",
      "nomadic-heart-of-mongolia",
      "altai-eagle-hunters-journey",
      "khuvsgul-wilderness-escape",
      "mongolia-grand-circuit",
      "winter-nomad-experience",
      "naadam-festival-journey",
      "terelj-steppe-escape",
    ],
    isPlaceholder: true,
  },
];
