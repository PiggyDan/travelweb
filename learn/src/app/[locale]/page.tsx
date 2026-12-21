import { ArrowRight, BookOpen, Compass, Languages, ScrollText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CourseCard } from "@/components/course-card";
import { GallopingRider } from "@/components/galloping-rider";
import { CategoryTiles } from "@/components/category-tiles";
import { CAMPAIGN_SLUG, copy as campaignCopy } from "@/content/campaign-copy";
import { backendGet } from "@/lib/backend";
import { CATEGORIES, lessonCount } from "@/content/catalog";
import { LANGUAGE_SLUGS, isLanguageCategory } from "@/content/categories";
import { toursUrl } from "@/content/tours";
import { getDictionary } from "@/lib/dictionary";
import { formatPrice, href, t } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";
import { pricedCourses, pricedTours } from "@/lib/prices";
import { site } from "@/lib/site";
import { graph, ldJson, organizationLd, websiteLd } from "@/lib/seo";

const WHY_ICONS = [Compass, Languages, BookOpen, ScrollText];

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  const [courses, tours, campaign] = await Promise.all([
    pricedCourses(), pricedTours(), backendGet<{ status: string }>(`/api/learn/campaign/${CAMPAIGN_SLUG}`),
  ]);
  const campaignOpen = campaign.data?.status === "ENROLLMENT_OPEN";
  const featured = courses.find((c) => c.featured)!;
  const price = featured.price ? formatPrice(featured.price, locale) : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(graph(organizationLd(), websiteLd(locale))) }} />
      <GallopingRider />
      {/* Learn & Win 2027 */}
      <section className="bg-[#0e1a2b] text-[#f6f1e7]">
        <Link href={href(locale, "/learn-and-win")} className="container-page flex flex-wrap items-center justify-between gap-4 py-6 hover:opacity-90">
          <span>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#d9c08b]">{t(campaignCopy.eyebrow, locale)} · {t(campaignOpen ? campaignCopy.open : campaignCopy.comingSoon, locale)}</span>
            <span className="mt-1 block font-display text-xl md:text-2xl">{t(campaignCopy.headline, locale)}</span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#d9c08b] px-5 py-2.5 text-sm font-medium text-[#0e1a2b]">
            {t(campaignOpen ? campaignCopy.enterCta : campaignCopy.subscribeTitle, locale)} <ArrowRight aria-hidden className="size-4" />
          </span>
        </Link>
      </section>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container-page grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <p className="eyebrow">{d.home.eyebrow}</p>
            <h1 className="display mt-5 text-[2.6rem] text-ink sm:text-6xl lg:text-[4.2rem]">{d.home.title}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">{d.home.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={href(locale, "/explore")} className="btn btn-primary">
                {d.home.ctaPrimary} <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link href={href(locale, "/pricing")} className="btn btn-secondary">
                {d.nav.pricing}
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-paper-2 sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image src="/images/riders-steppe.jpg" alt={locale === "mn" ? "Тал нутгаар давхих морьтон" : "Riders crossing the open steppe"} fill preload fetchPriority="high" sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 left-4 max-w-[17rem] rounded-2xl border border-line bg-card p-4 shadow-[0_20px_40px_-24px_rgba(27,25,21,0.35)] sm:left-[-1.5rem]">
              <p className="font-display text-3xl leading-none text-ink" lang="mn">
                Сайн байна уу?
              </p>
              <p className="mt-2 text-xs text-ink-3">{locale === "mn" ? "Монгол хэлний хамгийн түгээмэл мэндчилгээ" : "“Hello, how are you?”: your first Mongolian phrase"}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="border-y border-line bg-card/60">
        <div className="container-page grid gap-6 py-16 md:grid-cols-[1fr_1.3fr] md:gap-16">
          <h2 className="display text-3xl text-ink md:text-4xl">{d.home.introTitle}</h2>
          <p className="text-lg leading-relaxed text-ink-2">{d.home.introBody}</p>
        </div>
      </section>

      {/* Featured course */}
      <section className="container-page py-20">
        <p className="eyebrow">{d.home.featured}</p>
        <Link href={href(locale, `/courses/${featured.slug}`)} className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-line bg-card md:grid-cols-2">
          <div className="relative aspect-[16/11] bg-paper-2 md:aspect-auto">
            <Image src={featured.image} alt={t(featured.imageAlt, locale)} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
          </div>
          <div className="flex flex-col p-7 md:p-10">
            <span className="chip w-fit bg-accent-soft text-accent">{featured.level}</span>
            <h3 className="display mt-4 text-3xl text-ink md:text-[2.4rem]">{t(featured.title, locale)}</h3>
            <p className="mt-4 leading-relaxed text-ink-2">{t(featured.subtitle, locale)}</p>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6 text-sm">
              <div>
                <dt className="text-ink-3">{d.course.modules}</dt>
                <dd className="mt-1 text-xl font-semibold text-ink">{featured.modules.length}</dd>
              </div>
              <div>
                <dt className="text-ink-3">{d.course.lessons}</dt>
                <dd className="mt-1 text-xl font-semibold text-ink">{lessonCount(featured)}</dd>
              </div>
              {price && (
                <div>
                  <dt className="text-ink-3">{d.course.price}</dt>
                  <dd className="mt-1 text-xl font-semibold text-ink">{price.primary}</dd>
                </div>
              )}
            </dl>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent">
              {d.course.about} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </div>
        </Link>
      </section>

      {/* Categories */}
      <section className="container-page pb-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="display text-3xl text-ink md:text-4xl">{d.home.categories}</h2>
          <Link href={href(locale, "/explore")} className="hidden text-sm font-semibold text-accent hover:underline sm:inline">
            {d.home.viewAll}
          </Link>
        </div>
        <CategoryTiles categories={CATEGORIES.filter((c) => !isLanguageCategory(c.slug))} locale={locale} />
      </section>

      {/* English, Chinese, Korean and Russian for Mongolian speakers */}
      <section className="container-page pt-4 pb-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="display text-3xl text-ink md:text-4xl">{d.languages.homeTitle}</h2>
          <Link href={href(locale, "/languages")} className="hidden text-sm font-semibold text-accent hover:underline sm:inline">
            {d.home.viewAll}
          </Link>
        </div>
        <p className="mt-3 max-w-2xl text-ink-2">{d.languages.homeLead}</p>
        <CategoryTiles categories={LANGUAGE_SLUGS.map((slug) => CATEGORIES.find((c) => c.slug === slug)!)} locale={locale} columns={4} />
      </section>

      {/* Why learn Mongolian */}
      <section className="container-page py-20">
        <h2 className="display max-w-xl text-3xl text-ink md:text-4xl">{d.home.whyTitle}</h2>
        <ul className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {d.home.why.map((item, i) => {
            const Icon = WHY_ICONS[i]!;
            return (
              <li key={item.title} className="border-t border-ink pt-5">
                <Icon className="size-5 text-accent" aria-hidden />
                <h3 className="mt-4 text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{item.body}</p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Testimonials: only genuine ones. None yet, so we say so. */}
      <section className="container-page">
        <div className="rounded-[1.75rem] border border-dashed border-line-2 px-6 py-12 text-center">
          <h2 className="display text-2xl text-ink">{d.home.testimonialsTitle}</h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-ink-3">{d.home.testimonialsEmpty}</p>
        </div>
      </section>

      {/* Tour Mongolia: real Steppeum tours, linking through to steppeum.com */}
      <section className="mt-20 border-y border-line bg-paper-2/50">
        <div className="container-page py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow">{d.home.toursEyebrow}</p>
              <h2 className="display mt-3 text-3xl text-ink md:text-4xl">{d.home.toursTitle}</h2>
              <p className="mt-3 text-lg text-ink-2">{d.home.toursBody}</p>
            </div>
            <a href={toursUrl(site.mainSite, locale)} className="btn btn-primary">
              {d.home.toursCta} <ArrowRight className="size-4" aria-hidden />
            </a>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {tours.map((tour) => (
              <li key={tour.slug} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-card">
                <a href={toursUrl(site.mainSite, locale, tour.slug)} className="group flex flex-1 flex-col">
                  <span className="relative block aspect-[4/3] overflow-hidden bg-paper-2">
                    <Image src={tour.image} alt={tour.alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="text-xs font-semibold tracking-wide text-ink-3 uppercase">{t(tour.region, locale)}</span>
                    <span className="mt-1.5 text-lg font-semibold text-ink">{t(tour.title, locale)}</span>
                    <span className="mt-1.5 text-sm leading-relaxed text-ink-2">{t(tour.tagline, locale)}</span>
                    <span className="mt-auto flex items-center justify-between pt-4 text-sm">
                      <span className="text-ink-2">
                        {d.home.toursDays.replace("{n}", String(tour.days))} · {d.home.toursFrom} <strong className="text-ink">{tour.priceFrom}</strong>
                      </span>
                      <ArrowRight className="size-4 text-ink-3 transition-transform group-hover:translate-x-1 group-hover:text-ink" aria-hidden />
                    </span>
                  </span>
                </a>
                <p className="px-5 pb-4 text-[0.7rem] text-ink-3">
                  {d.home.toursPhoto}:{" "}
                  <a href={tour.credit.url} target="_blank" rel="noopener" className="underline hover:text-ink-2">
                    {tour.credit.author}
                  </a>
                  , {tour.credit.license}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Other courses */}
      <section className="container-page pt-20">
        <h2 className="display text-3xl text-ink md:text-4xl">{d.explore.title}</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.slice(0, 3).map((course) => (
            <CourseCard key={course.slug} course={course} locale={locale} />
          ))}
        </div>
      </section>
    </>
  );
}
