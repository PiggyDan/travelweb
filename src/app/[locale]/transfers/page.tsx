import { Info, PlaneLanding } from "lucide-react";
import type { Metadata } from "next";
import { BookingRequestForm } from "@/components/booking/booking-request-form";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { getDictionary } from "@/i18n/server";
import { resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { firstParam } from "@/lib/utils";
import { getPageImages } from "@/services/content-service";

const ROUTES = ["airport-city", "city-airport", "city-terelj"] as const;

export async function generateMetadata({ params }: PageProps<"/[locale]/transfers">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  return buildPageMetadata({ locale, path: routes.transfers, title: t.transfers.title, description: t.transfers.body });
}

export default async function TransfersPage({ params, searchParams }: PageProps<"/[locale]/transfers">) {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  const tr = t.transfers;
  const query = await searchParams;
  const route = ROUTES.find((r) => r === firstParam(query.route));
  const date = firstParam(query.date)?.match(/^\d{4}-\d{2}-\d{2}$/)?.[0];
  const passengers = Number(firstParam(query.passengers)) || undefined;
  const images = await getPageImages();

  return (
    <>
      <PageHero translated eyebrow={tr.eyebrow} title={tr.title} description={tr.body} image={images.journeySky} />

      <section aria-labelledby="routes-title" className="py-20 sm:py-24">
        <Container>
          <h2 id="routes-title" className="eyebrow text-copper-600">
            {tr.routesTitle}
          </h2>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-[1.75rem] bg-sand-200 md:grid-cols-3">
            {ROUTES.map((key, index) => (
              <Reveal as="li" key={key} delay={index * 0.06} className="bg-felt-50 p-8">
                <PlaneLanding aria-hidden className="size-5 text-copper-600" strokeWidth={1.5} />
                <p className="mt-6 font-display text-2xl text-sky-950">{tr.routes[key].title}</p>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-600">{tr.routes[key].body}</p>
                <p className="mt-6 text-xs font-semibold tracking-[0.14em] text-charcoal-500 uppercase">{tr.priceOnRequest}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="transfer-form" className="pb-24 sm:pb-32">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="transfer-form" className="mb-10 font-display text-4xl font-light text-sky-950">
              {tr.formTitle}
            </h2>
            <BookingRequestForm
              kind="transfer"
              item={{ slug: "airport-transfer", title: t.booking.kinds.transfer, partnerSlug: "steppeum-tour" }}
              defaults={{ route, date, adults: passengers }}
            />
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="rounded-[1.75rem] bg-sky-950 p-7 text-felt-50 lg:sticky lg:top-28">
              <h2 className="eyebrow text-copper-300">{tr.factsTitle}</h2>
              <ul className="mt-6 space-y-5">
                {tr.facts.map((fact) => (
                  <li key={fact} className="flex gap-3 text-sm leading-relaxed text-sky-100">
                    <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-300" />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
