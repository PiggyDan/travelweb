import type { Dictionary } from "@/i18n/dictionaries/en";
import { routes } from "./routes";

export interface NavItem {
  label: string;
  href: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

/** Site navigation with labels in the active language. */
export function buildNavigation(t: Dictionary) {
  const n = t.nav;
  const primary: NavItem[] = [
    { label: n.destinations, href: routes.destinations },
    { label: n.tours, href: routes.tours },
    { label: n.experiences, href: routes.experiences },
    { label: n.stays, href: routes.stays },
    { label: n.transfers, href: routes.transfers },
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
        { label: n.tripPlanner, href: routes.tripPlanner },
        { label: n.joinAsPartner, href: routes.partners },
        { label: n.operatorProfile, href: routes.partner("steppeum-tour") },
        { label: n.hunting, href: routes.hunting },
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
