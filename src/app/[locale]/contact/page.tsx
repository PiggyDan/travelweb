import { getTx } from "@/i18n/server";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { siteConfig } from "@/lib/site-config";
import { firstParam, formatDateRange } from "@/lib/utils";
import { getPageImages } from "@/services/content-service";
import { getTourBySlug, getTours } from "@/services/tour-service";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const tx = await getTx();
  const locale = await resolveLocale(params);
  return buildPageMetadata({
    locale,
    path: routes.contact,
    title: tx("Contact Us"),
    description: tx("Speak with a Mongolia-based travel planner about tours, private journeys and the Steppeum Guest House."),
  });
}

export default async function ContactPage({ params, searchParams }: PageProps<"/[locale]/contact">) {
  const tx = await getTx();
  await resolveLocale(params);
  const query = await searchParams;
  const tourSlug = firstParam(query.tour);
  const departureId = firstParam(query.departure);
  const huntingInquiry = firstParam(query.experience) === "hunting-shooting";

  const [images, tours, selectedTour] = await Promise.all([
    getPageImages(),
    getTours(),
    tourSlug ? getTourBySlug(tourSlug) : Promise.resolve(null),
  ]);
  const departure = selectedTour?.departures.find((d) => d.id === departureId);

  const details = [
    { label: tx("Email"), value: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}`, extra: siteConfig.contact.adminEmail, Icon: Mail },
    { label: tx("Phone"), value: siteConfig.contact.phone, href: `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`, Icon: Phone },
    { label: tx("Office"), value: siteConfig.contact.address, Icon: MapPin },
    { label: tx("Hours"), value: siteConfig.contact.hours, Icon: Clock },
  ];

  return (
    <>
      <PageHero
        eyebrow={tx("Contact")}
        title={tx("Let's start a conversation")}
        description={tx("Tell us a little about your plans. A planner based in Ulaanbaatar will reply personally — never with a template.")}
        image={images.contactHero}
      />

      <section aria-labelledby="contact-form-title" className="py-20 sm:py-28">
        <Container className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="contact-form-title" className="font-display text-3xl font-light text-sky-950 sm:text-4xl">
              {selectedTour ? `${tx("Enquire about")} ${selectedTour.title}` : huntingInquiry ? tx("Enquire about Hunting & Shooting") : tx("Send us an enquiry")}
            </h2>
            <p className="mt-5 leading-relaxed text-charcoal-600">
              {tx("Whether you have a tour in mind or just a feeling about Mongolia, we'd love to hear from you.")}
            </p>
            <ul className="mt-10 space-y-6">
              {details.map(({ label, value, href, extra, Icon }) => (
                <li key={label} className="flex gap-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-sand-100 text-copper-600">
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-charcoal-500 uppercase">{label}</p>
                    {href ? (
                      <a href={href} className="mt-1 block text-sky-950 underline-offset-4 hover:underline">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sky-950">{value}</p>
                    )}
                    {extra ? (
                      <a href={`mailto:${extra}`} className="mt-1 block text-sky-950 underline-offset-4 hover:underline">
                        {extra}
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="rounded-[2rem] bg-felt-50 p-6 ring-1 ring-sand-200 sm:p-10 lg:col-span-7 lg:col-start-6">
            <InquiryForm
              tours={tours.map((tour) => ({ value: tour.slug, label: tour.title }))}
              defaultTourSlug={selectedTour?.slug}
              defaultMessage={huntingInquiry ? tx("I'm interested in the Hunting & Shooting countryside day trip. Please send available dates, group pricing and transport options.") : undefined}
              departureLabel={departure ? formatDateRange(departure.startDate, departure.endDate) : undefined}
            />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
