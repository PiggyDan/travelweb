import type { Season } from "@/types/common";

/** Mongolian travel season for a month, given as "YYYY-MM" or a 1-based month number. */
export function monthToSeason(month: string | number): Season {
  const m = typeof month === "number" ? month : Number(month.slice(5, 7));
  if (m === 12 || m <= 2) return "winter";
  if (m <= 5) return "spring";
  if (m <= 8) return "summer";
  return "autumn";
}
