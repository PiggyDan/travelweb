import type React from "react";
import { ArrowUpRight } from "lucide-react";
import { BookingSearch } from "@/components/booking/booking-search";
import { LocaleLink } from "@/components/shared/locale-link";
import type { SelectOption } from "@/types/common";

export interface PlanLink {
  href: string;
  label: string;
  detail: React.ReactNode;
}

/**
 * Directly under the video hero: the site's existing booking search, then the four ways in
 * (tours, destinations, experiences, Journey Builder) with figures taken from live data.
 */
export function HeroPlanBand({
  destinations,
  experiences,
  links,
  label,
}: {
  destinations: SelectOption[];
  experiences: SelectOption[];
  links: PlanLink[];
  label: string;
}) {
  return (
    <section aria-label={label} data-header-overlay className="bg-sky-950 pb-16 text-white sm:pb-20">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="lg:-mt-2 lg:max-w-5xl">
          <BookingSearch destinations={destinations} experiences={experiences} />
        </div>
        <ul className="mt-10 grid grid-cols-2 border-t border-white/10 lg:mt-14 lg:grid-cols-4">
          {links.map((link) => (
            <li key={link.href} className="min-w-0 border-b border-white/10 even:border-l lg:border-b-0 lg:border-l lg:first:border-l-0">
              <LocaleLink
                href={link.href}
                className="group flex h-full flex-col justify-between gap-6 px-3 py-6 transition-colors hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white sm:px-5 lg:py-8"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="min-w-0 font-display text-[1.0625rem] font-light break-words sm:text-2xl">{link.label}</span>
                  <ArrowUpRight
                    aria-hidden
                    className="mt-1 hidden size-4 shrink-0 text-copper-300 sm:block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
                <span className="text-xs tracking-wide text-sky-200">{link.detail}</span>
              </LocaleLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
