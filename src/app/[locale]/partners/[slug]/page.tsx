import { BadgeCheck, Languages, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/shared/page-hero";
import { TourGrid } from "@/components/tours/tour-grid";
import { Container } from "@/components/ui/container";
import { format } from "@/i18n/format";
import { getDictionary } from "@/i18n/server";
import { localeStaticParams, resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { getPartnerBySlug, getPartners } from "@/services/partner-service";
import { getTours } from "@/services/tour-service";

export async function generateStaticParams() {
  const partners = await getPartners();
  return localeStaticParams().flatMap(({ locale }) => partners.map((partner) => ({ locale, slug: partner.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/partners/[slug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const partner = await getPartnerBySlug(slug);
  if (!partner) return {};
  return buildPageMetadata({ locale, path: routes.partner(slug), title: partner.name, description: partner.summary, image: partner.image });
}

export default async function PartnerPage({ params }: PageProps<"/[locale]/partners/[slug]">) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const t = await getDictionary(locale);
  const partner = await getPartnerBySlug(slug);
  if (!partner) notFound();
  const pp = t.partners.profile;
  const tours = (await getTours()).filter((tour) => partner.tourSlugs.includes(tour.slug));

  const facts = [
    { label: pp.basedIn, value: partner.baseLocation, Icon: MapPin },
    { label: pp.languages, value: partner.languages.join(", "), Icon: Languages },
    { label: pp.contact, value: partner.contact.email, href: `mailto:${partner.contact.email}`, Icon: Mail },
    ...(partner.contact.phone ? [{ label: "", value: partner.contact.phone, href: `tel:${partner.contact.phone.replace(/\s/g, "")}`, Icon: Phone }] : []),
  ];

  return (
    <>
      <PageHero
        size="large"
        eyebrow={partner.categories.map((c) => t.partners.categories[c]).join(" · ")}
        title={partner.name}
        description={partner.summary}
        image={partner.image}
      />

      <section className="py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="prose-editorial space-y-5 font-display text-2xl leading-relaxed font-light text-sky-950">
              {partner.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <h2 className="eyebrow mt-14 text-copper-600">{pp.operates}</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {partner.regions.map((region) => (
                <li key={region} className="rounded-full border border-sand-300 px-4 py-2 text-sm text-charcoal-700">
                  {region}
                </li>
              ))}
            </ul>
          </div>
          <aside className="space-y-6 lg:col-span-4 lg:col-start-9">
            <dl className="divide-y divide-sand-200 rounded-[1.75rem] bg-felt-50 p-6 ring-1 ring-sand-200">
              {facts.map(({ label, value, href, Icon }) => (
                <div key={value} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                  <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-600" />
                  <div>
                    {label && <dt className="text-xs font-semibold tracking-[0.16em] text-charcoal-500 uppercase">{label}</dt>}
                    <dd className="mt-1 text-sky-950">{href ? <a href={href} className="underline-offset-4 hover:underline">{value}</a> : value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="rounded-[1.75rem] bg-sand-100 p-6">
              <p className="flex items-center gap-2 text-sm font-semibold text-sky-950">
                <BadgeCheck aria-hidden className="size-4 text-copper-600" />
                {pp.verified}
              </p>
              {partner.verified.length > 0 ? (
                <ul className="mt-3 space-y-1 text-sm text-charcoal-600">
                  {partner.verified.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-charcoal-600">{pp.notYetVerified}</p>
              )}
              {partner.isPlaceholder && <p className="mt-4 text-xs text-copper-700">{t.common.placeholder}</p>}
            </div>
          </aside>
        </Container>
      </section>

      {tours.length > 0 && (
        <section aria-labelledby="partner-tours" className="bg-sand-50 py-20 sm:py-28">
          <Container>
            <h2 id="partner-tours" className="mb-12 font-display text-4xl font-light text-sky-950 sm:text-5xl">
              {format(pp.tours, { name: partner.name })}
            </h2>
            <TourGrid tours={tours} />
          </Container>
        </section>
      )}
    </>
  );
}
