import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/types/common";
import { routes } from "./routes";
import { siteConfig } from "./site-config";

export interface NavItem {
  label: string;
  href: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

/** STEPPEUM Learn in the visitor's language: it has Mongolian and English, so every other language opens English. */
export function learnHref(locale: Locale): string {
  return `${siteConfig.learnUrl}/${locale === "mn" ? "mn" : "en"}`;
}

/** Site navigation with labels in the active language. */
export function buildNavigation(t: Dictionary, locale: Locale) {
  const n = t.nav;
  const learn: NavItem = { label: n.learn, href: learnHref(locale) };
  const primary: NavItem[] = [
    { label: n.destinations, href: routes.destinations },
    { label: n.tours, href: routes.tours },
    { label: n.buildTrip, href: routes.buildTrip },
    { label: n.experiences, href: routes.experiences },
    { label: n.stays, href: routes.stays },
    { label: n.transfers, href: routes.transfers },
    learn,
    { label: n.shop, href: routes.shop },
    { label: n.partners, href: routes.partners },
  ];

  const secondary: NavItem[] = [
    { label: n.hunting, href: routes.hunting },
    { label: n.guestHouse, href: routes.guestHouse },
    { label: n.worldMap, href: routes.explore },
    { label: n.travelInfo, href: routes.travelInformation },
    { label: n.festivals, href: routes.festivals },
    { label: n.journal, href: routes.journal },
    { label: n.about, href: routes.about },
    { label: n.faq, href: routes.faq },
    { label: n.contact, href: routes.contact },
  ];

  const footer: NavGroup[] = [
    {
      title: n.explore,
      items: [
        { label: n.destinations, href: routes.destinations },
        { label: n.tours, href: routes.tours },
        { label: n.privateTours, href: routes.toursByType("private") },
        { label: n.groupTours, href: routes.toursByType("group") },
        { label: n.experiences, href: routes.experiences },
        { label: n.worldMap, href: routes.explore },
      ],
    },
    {
      title: n.platform,
      items: [
        { label: n.stays, href: routes.stays },
        { label: n.transfers, href: routes.transfers },
        { label: n.buildTrip, href: routes.buildTrip },
        { label: n.tripPlanner, href: routes.tripPlanner },
        { label: n.joinAsPartner, href: routes.partners },
        { label: n.operatorProfile, href: routes.partner("steppeum-tour") },
        { label: n.hunting, href: routes.hunting },
        learn,
      ],
    },
    {
      title: n.support,
      items: [
        { label: n.about, href: routes.about },
        { label: n.travelInfo, href: routes.travelInformation },
        { label: n.faq, href: routes.faq },
        { label: n.contact, href: routes.contact },
        { label: n.bookingTerms, href: routes.bookingTerms },
        { label: n.privacy, href: routes.privacy },
      ],
    },
  ];

  return { primary, secondary, footer };
}
