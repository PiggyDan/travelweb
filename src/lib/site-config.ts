/**
 * Site-wide configuration.
 *
 * `url` is the canonical domain used for SEO (canonical tags, hreflang, sitemap, robots,
 * Open Graph and JSON-LD). It can be overridden with NEXT_PUBLIC_SITE_URL, e.g. for staging.
 *
 * Social URLs: an empty string means "no account yet"; the footer and JSON-LD skip it.
 */
export const siteConfig = {
  name: "Steppeum Tour",
  shortName: "Steppeum Tour",
  tagline: "Journeys across Mongolia, guided by people who call it home.",
  description:
    "Steppeum Tour designs small-group, private and tailor-made journeys across Mongolia — from the Gobi Desert and Altai Mountains to Lake Khuvsgul — led by Mongolian guides.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://steppeum.com").replace(/\/$/, ""),
  /** STEPPEUM Learn — the separate education site (its own Vercel project). It has English and Mongolian. */
  learnUrl: (process.env.NEXT_PUBLIC_LEARN_URL ?? "https://learn.steppeum.com").replace(/\/$/, ""),
  ogImage: {
    src: "/images/gobi/dune-hikers.jpg",
    width: 1920,
    height: 1275,
    alt: "Two travellers on the crest of a vast sand dune in the Gobi Desert",
  },
  contact: {
    email: "odolgion222@gmail.com",
    adminEmail: "admin@steppeum.com",
    phone: "+976 8909 0126", // tel: links strip the spaces → +97689090126
    address: "Ulaanbaatar, Mongolia",
    hours: "Mon – Sat, 09:00 – 18:00 (UTC+8)",
  },
  social: {
    instagram: "",
    facebook: "https://www.facebook.com/STEPPEUM",
    tiktok: "https://www.tiktok.com/@steppeum",
    youtube: "",
  },
} as const;
