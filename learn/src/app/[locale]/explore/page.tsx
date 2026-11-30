import type { Metadata } from "next";
import { ExploreBrowser } from "@/components/explore-browser";
import { PageIntro } from "@/components/page-intro";
import { toOutline } from "@/content/catalog";
import { pricedCourses } from "@/lib/prices";
import { getDictionary } from "@/lib/dictionary";
import { resolveLocale } from "@/lib/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/explore">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return { title: getDictionary(locale).explore.title, alternates: { canonical: `/${locale}/explore` } };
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
