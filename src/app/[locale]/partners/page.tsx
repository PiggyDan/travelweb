import { Check, Clock3 } from "lucide-react";
import type { Metadata } from "next";
import { PartnerApplicationForm } from "@/components/partners/partner-application-form";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { getDictionary } from "@/i18n/server";
import { resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { getPageImages } from "@/services/content-service";

const CATEGORIES = ["guide", "tour_operator", "ger_camp", "guest_house", "hotel", "driver", "restaurant", "activity"] as const;

export async function generateMetadata({ params }: PageProps<"/[locale]/partners">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  return buildPageMetadata({ locale, path: routes.partners, title: t.partners.eyebrow, description: t.partners.body });
}

export default async function PartnersPage({ params }: PageProps<"/[locale]/partners">) {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  const p = t.partners;
  const images = await getPageImages();

  return (
    <>
      <PageHero translated size="large" eyebrow={p.eyebrow} title={p.title} description={p.body} image={images.partners} />

      <section aria-labelledby="who-title" className="py-20 sm:py-28">
        <Container>
          <h2 id="who-title" className="eyebrow text-copper-600">
            {p.whoTitle}
          </h2>
          <ul className="mt-10 grid border-t border-sand-300 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((category, index) => (
              <Reveal as="li" key={category} delay={(index % 4) * 0.05} className="border-b border-sand-300 py-8 sm:pr-8">
                <span className="font-sans text-xs tracking-[0.2em] text-charcoal-400">{String(index + 1).padStart(2, "0")}</span>
                <p className="mt-4 font-display text-3xl font-light text-sky-950">{p.categories[category]}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="how-title" className="bg-sky-950 py-20 text-felt-50 sm:py-28" data-header-overlay>
        <Container>
          <h2 id="how-title" className="font-display text-5xl font-light sm:text-6xl">
            {p.howTitle}
          </h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {p.how.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 0.08}>
                <span className="font-display text-6xl font-light text-copper-300">{index + 1}</span>
                <p className="mt-6 text-lg font-semibold">{step.title}</p>
                <p className="mt-3 leading-relaxed text-sky-200">{step.body}</p>
              </Reveal>
            ))}
          </ol>
          <div className="mt-20 grid gap-10 border-t border-white/10 pt-12 md:grid-cols-2">
            <div>
              <h3 className="eyebrow text-copper-300">{p.statusTitle}</h3>
              <ul className="mt-6 space-y-3">
                {p.live.map((item) => (
                  <li key={item} className="flex gap-3 text-sky-50">
                    <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-copper-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="eyebrow text-sky-300">{p.comingTitle}</h3>
              <ul className="mt-6 space-y-3">
                {p.coming.map((item) => (
                  <li key={item} className="flex gap-3 text-sky-200">
                    <Clock3 aria-hidden className="mt-0.5 size-5 shrink-0 text-sky-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section id="apply" aria-labelledby="apply-title" className="py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="apply-title" className="font-display text-4xl font-light text-sky-950 sm:text-5xl">
              {p.applyTitle}
            </h2>
            <p className="mt-5 leading-relaxed text-charcoal-600">{p.applyBody}</p>
          </Reveal>
          <div className="rounded-[2rem] bg-felt-50 p-6 ring-1 ring-sand-200 sm:p-10 lg:col-span-7 lg:col-start-6">
            <PartnerApplicationForm />
          </div>
        </Container>
      </section>
    </>
  );
}
