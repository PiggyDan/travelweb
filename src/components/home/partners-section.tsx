import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { routes } from "@/lib/routes";
import type { ImageAsset } from "@/types/common";

const CATEGORY_ORDER = ["guide", "tour_operator", "ger_camp", "guest_house", "hotel", "driver", "restaurant", "activity"] as const;

/** Invitation to local businesses: the marketplace side of the platform. */
export function PartnersSection({ t, image }: { t: Dictionary; image: ImageAsset }) {
  return (
    <section aria-labelledby="partners-title" className="bg-sand-50 py-24 sm:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-12">
        <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[2rem] lg:col-span-5">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <p className="eyebrow text-copper-600">{t.home.partnerEyebrow}</p>
          <h2 id="partners-title" className="mt-5 font-display text-4xl leading-[1.05] font-light tracking-tight text-balance text-sky-950 sm:text-6xl">
            {t.home.partnerTitle}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal-600">{t.home.partnerBody}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {CATEGORY_ORDER.map((category) => (
              <li key={category} className="rounded-full border border-sand-300 px-4 py-2 text-sm text-charcoal-700">
                {t.partners.categories[category]}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={`${routes.partners}#apply`} variant="dark">
              {t.home.partnerCta}
            </ButtonLink>
            <ButtonLink href={routes.partners} variant="outline-dark">
              {t.home.partnerSecondary}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
