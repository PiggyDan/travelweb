import type { DestinationGuide } from "@/types/destination";

/**
 * MOCK DATA — read only through `services/destination-service.ts`.
 * Distances are approximate road kilometres; flight times are typical
 * scheduled durations and vary by season and airline. Review with the
 * operations team before launch.
 */
export const destinationGuides: DestinationGuide[] = [
  {
    slug: "gobi-desert",
    distance: { km: 550, to: "Dalanzadgad" },
    gettingThere: [
      "Domestic flights from Ulaanbaatar to Dalanzadgad take around an hour and a half.",
      "By road it is a long day south, then rough desert tracks between the sights.",
    ],
    practical: [
      { label: "Climate", value: "Hot days (up to the mid-30s °C in summer), cool nights; strong spring winds." },
      { label: "Connectivity", value: "Mobile signal in Dalanzadgad and some camps; little in between." },
      { label: "Bring", value: "Sun protection, a buff for dust, a warm layer for the evenings." },
    ],
    experienceSlugs: ["camel-riding", "ger-camps", "hiking", "photography"],
    accent: "#c9a878",
  },
  {
    slug: "khuvsgul-lake",
    distance: { km: 770, to: "Khatgal" },
    gettingThere: [
      "Fly to Mörön (around an hour and a half), then about two hours by road to Khatgal at the lake’s southern tip.",
      "Overland from Ulaanbaatar takes two days via Bulgan.",
    ],
    practical: [
      { label: "Climate", value: "Cool summers (often 15–20 °C) and freezing winters; the lake ices over from January to April." },
      { label: "Park fees", value: "Khuvsgul National Park charges an entry fee, arranged for you on our tours." },
      { label: "Bring", value: "Rain layer, insect repellent, warm clothes even in July." },
    ],
    experienceSlugs: ["horseback-riding", "hiking", "ger-camps", "photography"],
    accent: "#5f7fa3",
  },
  {
    slug: "altai-mountains",
    distance: { km: 1640, to: "Ölgii" },
    gettingThere: [
      "Domestic flights connect Ulaanbaatar with Ölgii in around three hours.",
      "Overland it is an expedition of four days or more each way.",
    ],
    practical: [
      { label: "Altitude", value: "Valleys sit between 2,000 and 3,000 m; Tavan Bogd base camp is around 3,100 m." },
      { label: "Permits", value: "Tavan Bogd lies in a border zone and needs a permit, which we arrange in advance." },
      { label: "Language", value: "Kazakh is widely spoken in Bayan-Ölgii; your guide translates." },
    ],
    experienceSlugs: ["eagle-hunters", "nomadic-family-stay", "hiking", "photography", "festivals"],
    accent: "#b3c4d7",
  },
  {
    slug: "central-mongolia",
    distance: { km: 100, to: "Khustai National Park" },
    gettingThere: [
      "Khustai is around two hours from Ulaanbaatar by road.",
      "Arkhangai and the Tsenkher hot springs are a further day’s drive west.",
    ],
    practical: [
      { label: "Climate", value: "Warm summer days, cold nights; afternoon thunderstorms are common in July." },
      { label: "Connectivity", value: "Good mobile coverage near towns and main roads." },
      { label: "Etiquette", value: "Accept tea with both hands, and don’t step on a ger’s threshold." },
    ],
    experienceSlugs: ["nomadic-family-stay", "horseback-riding", "ger-camps", "festivals"],
    accent: "#8a956a",
  },
  {
    slug: "orkhon-valley",
    distance: { km: 360, to: "Kharkhorin" },
    gettingThere: [
      "Kharkhorin is around six hours from Ulaanbaatar on a paved road.",
      "The Ulaan Tsutgalan waterfall is a further half day upstream on dirt tracks.",
    ],
    practical: [
      { label: "Heritage", value: "Part of the Orkhon Valley Cultural Landscape, a UNESCO World Heritage Site." },
      { label: "Opening hours", value: "Erdene Zuu monastery and the Kharkhorum Museum open daily in summer." },
      { label: "Bring", value: "Modest clothing for temples, sturdy shoes for the waterfall gorge." },
    ],
    experienceSlugs: ["horseback-riding", "ger-camps", "festivals", "nomadic-family-stay"],
    accent: "#a7b289",
  },
  {
    slug: "terelj",
    distance: { km: 60, to: "Turtle Rock" },
    gettingThere: [
      "Around an hour to an hour and a half by road from central Ulaanbaatar, depending on traffic.",
      "An easy first or last night of a longer journey.",
    ],
    practical: [
      { label: "Season", value: "Open all year; winter brings frozen rivers and very cold, clear days." },
      { label: "Connectivity", value: "Mobile signal across most of the park." },
      { label: "Park fees", value: "A small national park fee, included on our tours." },
    ],
    experienceSlugs: ["horseback-riding", "hiking", "ger-camps"],
    accent: "#7d8f5a",
  },
  {
    slug: "eastern-mongolia",
    distance: { km: 330, to: "Chinggis City (Öndörkhaan)" },
    gettingThere: [
      "Overland by 4×4 — the east rewards a slow journey of a week or more.",
      "Choibalsan, the region’s largest town, has domestic flights.",
    ],
    practical: [
      { label: "Wildlife", value: "Mongolian gazelle, cranes and waterfowl — bring binoculars." },
      { label: "Services", value: "Few camps and long distances; we travel with camping equipment." },
      { label: "Permits", value: "Some areas near the border require permits, arranged by us." },
    ],
    experienceSlugs: ["photography", "hiking", "horseback-riding"],
    accent: "#e2b98c",
  },
];
