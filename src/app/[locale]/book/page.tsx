import { Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BookingRequestForm, type BookableDeparture, type BookableItem, type StayRoom } from "@/components/booking/booking-request-form";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/ui/container";
import { plural } from "@/i18n/format";
import { getDictionary } from "@/i18n/server";
import { resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { firstParam } from "@/lib/utils";
import { getExperiences, getGuestHouse, getPageImages } from "@/services/content-service";
import { getTourBySlug } from "@/services/tour-service";
import type { ImageAsset } from "@/types/common";

const KINDS = ["tour", "stay", "transfer", "experience"] as const;
type Kind = (typeof KINDS)[number];

const OPERATOR = "steppeum-tour";

export async function generateMetadata({ params }: PageProps<"/[locale]/book">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  return {
    ...buildPageMetadata({ locale, path: "/book", title: t.booking.requestTitle, description: t.booking.availabilityNote }),
    robots: { index: false },
  };
}

export default async function BookPage({ params, searchParams }: PageProps<"/[locale]/book">) {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  const query = await searchParams;
  const kind = KINDS.find((k) => k === firstParam(query.kind)) ?? "tour";
  const itemSlug = firstParam(query.item);
  const date = firstParam(query.date)?.match(/^\d{4}-\d{2}-\d{2}$/)?.[0];
  const adults = Number(firstParam(query.adults)) || undefined;
  const nights = Number(firstParam(query.nights)) || undefined;
  const route = firstParam(query.route);

  const images = await getPageImages();
  let item: BookableItem | undefined;
  let image: ImageAsset = images.contactHero;
  let departures: BookableDeparture[] = [];
  let rooms: StayRoom[] = [];
  let facts: string[] = [];

  if (kind === "tour") {
    const tour = itemSlug ? await getTourBySlug(itemSlug) : null;
    if (!tour) notFound();
    item = {
      slug: tour.slug,
      title: tour.title,
      partnerSlug: OPERATOR,
      priceFromUsd: tour.priceFrom?.amount,
      priceTiers: tour.priceTiers,
      durationDays: tour.durationDays,
      maxGroup: tour.groupSize.max,
    };
    image = tour.heroImage;
    departures = tour.departures.map((d) => ({
      id: d.id,
      startDate: d.startDate,
      endDate: d.endDate,
      priceUsd: d.price?.amount,
      bookable: d.status !== "full",
    }));
    facts = [tour.regionLabel, plural(tour.durationDays, t.common.day, t.common.days)];
  } else if (kind === "stay") {
    const house = await getGuestHouse();
    item = { slug: "steppeum-guest-house", title: house.name, partnerSlug: OPERATOR };
    image = house.heroImage;
    rooms = house.rooms.map((room) => ({ id: room.id, name: room.name, sleeps: room.sleeps }));
    facts = [house.address];
  } else if (kind === "experience") {
    const experiences = await getExperiences();
    const experience = experiences.find((e) => e.slug === itemSlug);
    const cityDay = itemSlug === "ulaanbaatar-city-day";
    if (!experience && !cityDay) notFound();
    item = {
      slug: experience?.slug ?? "ulaanbaatar-city-day",
      title: experience
        ? (t.journey.experiences.items[experience.slug as keyof typeof t.journey.experiences.items]?.title ?? experience.title)
        : t.journey.city.services.explore.title,
      partnerSlug: OPERATOR,
    };
    image = experience?.image ?? images.ulaanbaatar;
  } else {
    item = { slug: "airport-transfer", title: t.booking.kinds.transfer, partnerSlug: OPERATOR };
    image = images.journeySky;
  }

  return (
    <>
      <PageHero translated eyebrow={`${t.booking.requestTitle} · ${t.booking.kinds[kind as Kind]}`} title={item.title} image={image} />

      <section className="py-16 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <BookingRequestForm
              kind={kind}
              item={item}
              departures={departures}
              rooms={rooms}
              defaults={{ departureId: firstParam(query.departure), date, adults, nights, route }}
            />
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="space-y-8 lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-[1.75rem] bg-felt-50 ring-1 ring-sand-200">
                <div className="relative aspect-[16/10]">
                  <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <p className="eyebrow text-copper-600">{t.booking.kinds[kind as Kind]}</p>
                  <p className="mt-2 font-display text-2xl text-sky-950">{item.title}</p>
                  {facts.length > 0 && <p className="mt-2 text-sm text-charcoal-600">{facts.join(" · ")}</p>}
                </div>
              </div>

              <div className="rounded-[1.75rem] bg-sky-950 p-7 text-felt-50">
                <h2 className="eyebrow text-copper-300">{t.booking.whatNext}</h2>
                <ol className="mt-6 space-y-6">
                  {t.booking.steps.map((step, index) => (
                    <li key={step.title} className="flex gap-4">
                      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-white/20 font-display text-sm">
                        {index + 1}
                      </span>
                      <span>
                        <span className="block font-semibold">{step.title}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-sky-200">{step.body}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <ul className="mt-8 space-y-2 border-t border-white/10 pt-6 text-xs text-sky-200">
                  {t.booking.reassurance.map((line) => (
                    <li key={line} className="flex items-center gap-2">
                      <Check aria-hidden className="size-3.5 text-copper-300" />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
