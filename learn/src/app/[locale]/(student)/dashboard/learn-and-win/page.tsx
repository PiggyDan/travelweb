import { notFound } from "next/navigation";
import { CampaignTracker, type Tracker } from "@/components/campaign-tracker";
import { CAMPAIGN_SLUG } from "@/content/campaign-copy";
import { getCourse } from "@/content/catalog";
import { backendGet } from "@/lib/backend";
import { formatPrice } from "@/lib/i18n";
import { pricedBundle, pricedCourse } from "@/lib/prices";
import { t } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";

interface ProgressRow {
  courseSlug: string;
  lessonSlug: string;
  completedAt: string | null;
}

/** The participant's qualification tracker. 404 while the campaign is in DRAFT (the API decides). */
export default async function Page({ params }: PageProps<"/[locale]/dashboard/learn-and-win">) {
  const locale = await resolveLocale(params);
  const { data } = await backendGet<Tracker>(`/api/learn/campaign/${CAMPAIGN_SLUG}/me`);
  if (!data) notFound();
  // Lesson completion is browser-reported, so it is shown for information only (never as proof).
  const progress: { title: string; done: number; total: number }[] = [];
  const courses = data.entry?.progressCourses ?? [];
  if (courses.length) {
    const rows = (await backendGet<ProgressRow[]>("/api/learn/progress")).data ?? [];
    for (const slug of courses) {
      const course = getCourse(slug);
      if (!course) continue;
      const lessons = new Set(course.modules.flatMap((m) => m.lessons.map((l) => l.slug)));
      const done = rows.filter((r) => r.courseSlug === slug && r.completedAt && lessons.has(r.lessonSlug)).length;
      progress.push({ title: t(course.title, locale), done, total: lessons.size });
    }
  }
  // The packs this entry can buy to qualify, with their current prices, for the purchase step's buttons.
  const packs: { slug: string; title: string; price: string }[] = [];
  for (const slug of data.entry?.eligibleBundles ?? []) {
    const item = (await pricedBundle(slug)) ?? (await pricedCourse(slug));
    if (item?.price) packs.push({ slug, title: t(item.title, locale), price: formatPrice(item.price, locale).primary });
  }
  return <CampaignTracker initial={data} progress={progress} packs={packs} />;
}
