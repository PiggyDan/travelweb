import "server-only";
import { BUNDLES, COURSES, type Bundle } from "@/content/catalog";
import { TOURS } from "@/content/tours";
import type { Course } from "@/content/types";

/**
 * Prices staff set in the Business Hub (Shop → Prices), from the backend's public `GET /api/prices`
 * (whole US dollars), and today's Bank of Mongolia USD rate: every ₮ price is the $ price at that rate,
 * to the nearest 1,000₮, the same sum the backend charges. Cached for 60 seconds. Anything not set, or
 * every price if the backend can't be reached, uses the built-in price in src/content.
 * What an order is charged is always decided by the backend, never by these numbers.
 */
const BACKEND = (process.env.BACKEND_URL ?? "http://127.0.0.1:8000").replace(/\/+$/, "");

interface PriceMap {
  tours: Record<string, number>;
  courses: Record<string, number>;
  /** ₮ per $1 today, or null: then the fixed ₮ prices apply. */
  usdToMnt: number | null;
}

const EMPTY: PriceMap = { tours: {}, courses: {}, usdToMnt: null };

/** Same rule as the backend (app/fx.py): USD × rate, to the nearest 1,000₮. */
function mntFor(usd: number, rate: number) {
  return Math.round((usd * rate) / 1000) * 1000;
}

function withRate<P extends { usd: number; mnt?: number }>(price: P, map: PriceMap): P {
  return map.usdToMnt ? { ...price, mnt: mntFor(price.usd, map.usdToMnt) } : price;
}

async function getPriceMap(): Promise<PriceMap> {
  try {
    const res = await fetch(`${BACKEND}/api/prices`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(4000) });
    if (!res.ok) return EMPTY;
    const data = (await res.json()) as Partial<PriceMap>;
    const rate = typeof data.usdToMnt === "number" && data.usdToMnt > 0 ? data.usdToMnt : null;
    return { tours: data.tours ?? {}, courses: data.courses ?? {}, usdToMnt: rate };
  } catch {
    return EMPTY;
  }
}

function priced(course: Course, map: PriceMap): Course {
  if (!course.price) return course;
  const usd = map.courses[course.slug];
  const price = usd ? { ...course.price, usd } : course.price;
  return { ...course, price: withRate(price, map) };
}

export async function pricedCourses(): Promise<Course[]> {
  const map = await getPriceMap();
  return COURSES.map((c) => priced(c, map));
}

export async function pricedCourse(slug: string): Promise<Course | undefined> {
  return (await pricedCourses()).find((c) => c.slug === slug);
}

function pricedB(bundle: Bundle, map: PriceMap) {
  const courses = bundle.includes.map((slug) => COURSES.find((c) => c.slug === slug)!).filter(Boolean).map((c) => priced(c, map));
  const usd = map.courses[bundle.slug];
  const price = usd ? { ...bundle.price, usd } : bundle.price;
  return { ...bundle, price: withRate(price, map), courses };
}

/** Every bundle at its current price, with its courses at theirs. */
export async function pricedBundles() {
  const map = await getPriceMap();
  return BUNDLES.map((b) => pricedB(b, map));
}

export async function pricedBundle(slug: string) {
  return (await pricedBundles()).find((b) => b.slug === slug);
}

/** The homepage tour teasers with their current "from" prices on steppeum.com. */
export async function pricedTours() {
  const map = await getPriceMap();
  const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  return TOURS.map((t) => (map.tours[t.slug] ? { ...t, priceFrom: fmt.format(map.tours[t.slug]) } : t));
}
