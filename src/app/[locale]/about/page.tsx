import { getTx } from "@/i18n/server";
import type { Metadata } from "next";
import Image from "next/image";
import { WhySection } from "@/components/home/why-section";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { getBrandPillars, getPageImages } from "@/services/content-service";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const tx = await getTx();
  const locale = await resolveLocale(params);
  return buildPageMetadata({
    locale,
    path: routes.about,
    title: tx("About Us"),
    description:
      tx("A Mongolian travel company based in Ulaanbaatar, designing small-group and private journeys with local guides and nomadic families."),
  });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const tx = await getTx();
  await resolveLocale(params);
  const [images, pillars] = await Promise.all([getPageImages(), getBrandPillars()]);

  return (
    <>
      <PageHero
        eyebrow={tx("About us")}
        title={tx("Born under the same sky")}
        description={tx("Steppeum Tour is a Mongolian company, run from Ulaanbaatar by people who grew up between the city and the steppe.")}
        image={images.aboutHero}
      />

      <section aria-labelledby="story-title" className="py-20 sm:py-28 lg:py-36">
        <Container className="grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow text-copper-600">{tx("Our story")}</p>
            <h2 id="story-title" className="mt-6 font-display text-4xl leading-[1.08] font-light text-sky-950 sm:text-5xl">
              {tx("We started by showing friends our country.")}{" "}<span className="italic">{tx("We never really stopped.")}</span>
            </h2>
            <div className="prose-editorial mt-8 text-lg leading-relaxed text-charcoal-700">
              <p>
                {tx("Many of us have family in the countryside — herders in Arkhangai, eagle hunters in the Altai, relatives who still move camp with the seasons. Showing visitors that world, honestly and on its own terms, is why Steppeum Tour exists.")}
              </p>
              <p>
                {tx("We keep groups small, work with the same families year after year, and pay them fairly. We plan slowly, so that you can travel slowly. And we stay close to every journey, from the first message to the last night in our guest house.")}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative aspect-[4/5] overflow-hidden rounded-[2rem] lg:col-span-5 lg:col-start-8">
            <Image
              src={images.aboutStory.src}
              alt={images.aboutStory.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </Container>
      </section>

      <WhySection pillars={pillars} image={images.why} eyebrow={tx("What we believe")} title={tx("Five promises we make on every journey.")} />

      <CtaBanner
        title={
          <>
            {tx("Travel with")}{" "}<span className="italic">{tx("people who know.")}</span>
          </>
        }
        image={images.finalCta}
        primary={{ label: tx("Plan my journey"), href: routes.tripPlanner }}
        secondary={{ label: tx("Contact us"), href: routes.contact }}
      />
    </>
  );
}
