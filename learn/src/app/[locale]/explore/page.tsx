import type { Metadata } from "next";
import { ExploreBrowser } from "@/components/explore-browser";
import { PageIntro } from "@/components/page-intro";
import { toOutline } from "@/content/catalog";
import { pricedCourses } from "@/lib/prices";
import { getDictionary } from "@/lib/dictionary";
import { resolveLocale } from "@/lib/params";
import { alternates, openGraph } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/explore">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return {
    title: getDictionary(locale).explore.title,
    description:
      locale === "mn"
        ? "Steppeum Learn-ийн бүх сургалт: монгол хэл, монгол бичиг, түүх, соёл, урлаг, мөн найман гадаад хэл."
        : "Browse every Steppeum Learn course: Mongolian language A1–C2, the traditional script, history, culture and arts, and eight world languages for Mongolian speakers.",
    alternates: alternates(locale, "/explore"),
    openGraph: openGraph(locale),
  };
}

export default async function ExplorePage({ params }: PageProps<"/[locale]/explore">) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  return (
    <>
      <PageIntro title={d.explore.title} lead={d.explore.lead} />
      <div className="container-page">
        <ExploreBrowser courses={(await pricedCourses()).map(toOutline)} />
      </div>
    </>
  );
}
