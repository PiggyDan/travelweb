"use client";

import { BedDouble, Car, Compass, PlaneLanding, Smartphone, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { useT } from "@/components/providers/preferences-provider";
import { LocaleLink } from "@/components/shared/locale-link";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { routes } from "@/lib/routes";

const SERVICES = [
  { key: "pickup", Icon: PlaneLanding, href: routes.transfers },
  { key: "transfers", Icon: Car, href: routes.transfers },
  { key: "guides", Icon: UserRound, href: routes.partner("steppeum-tour") },
  { key: "preparation", Icon: Compass, href: routes.travelInformation },
  { key: "accommodation", Icon: BedDouble, href: routes.stays },
  { key: "connectivity", Icon: Smartphone, href: routes.travelInformation },
] as const;

/** Chapter two: what is arranged for you on landing. Continues seamlessly from the sky's navy fade. */
export function JourneyArrival() {
  const t = useT();
  const a = t.journey.arrival;
  return (
    <section data-chapter="arrival" data-header-overlay aria-labelledby="arrival-title" className="relative bg-sky-950 pt-6 pb-24 text-felt-50 sm:pb-32">
      <div className="mx-auto grid max-w-[90rem] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        <Reveal className="lg:col-span-5">
          <h2 id="arrival-title" className="eyebrow text-copper-300">
            {a.servicesTitle}
          </h2>
          <p className="mt-6 font-display text-3xl leading-snug font-light text-balance sm:text-4xl">{a.body}</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <ButtonLink href={routes.transfers} variant="light">
              {a.cta}
            </ButtonLink>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-sky-300">{a.note}</p>
        </Reveal>

        <ol className="grid border-t border-white/10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
          {SERVICES.map(({ key, Icon, href }, index) => {
            const service = a.services[key];
            return (
              <Reveal as="li" key={key} delay={index * 0.05} className="border-b border-white/10 sm:odd:border-r sm:odd:pr-8 sm:even:pl-8">
                <ButtonlessLink href={href}>
                  <span className="flex items-center justify-between">
                    <Icon aria-hidden className="size-5 text-copper-300" strokeWidth={1.25} />
                    <span className="font-sans text-[0.6875rem] tracking-[0.2em] text-sky-400">{String(index + 1).padStart(2, "0")}</span>
                  </span>
                  <span className="mt-6 block font-display text-2xl font-light">{service.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-sky-200">{service.body}</span>
                </ButtonlessLink>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function ButtonlessLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <LocaleLink href={href} className="group block py-8 transition-colors hover:text-white">
      {children}
    </LocaleLink>
  );
}
