import { ArrowRight, Map } from "lucide-react";
import { LocaleLink } from "@/components/shared/locale-link";
import { buttonClasses } from "@/components/ui/button";
import { routes } from "@/lib/routes";

/** Home page entry to the Journey Builder. */
export function BuildTripBanner({ copy }: { copy: { eyebrow: string; title: string; body: string; note: string; cta: string } }) {
  return (
    <section aria-labelledby="build-trip-title" className="bg-sand-50 pb-20 sm:pb-24">
      <div className="mx-auto max-w-[90rem] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 rounded-[1.5rem] bg-sky-950 p-8 text-felt-100 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3 flex items-center gap-2 text-copper-300">
              <Map aria-hidden className="size-4" strokeWidth={1.5} />
              {copy.eyebrow}
            </p>
            <h2 id="build-trip-title" className="font-display text-3xl leading-[1.05] font-light tracking-tight text-balance sm:text-4xl">
              {copy.title}
            </h2>
            <p className="mt-4 text-sm leading-6 text-sky-100 sm:text-base">{copy.body}</p>
            <p className="mt-3 text-xs text-sky-200">{copy.note}</p>
          </div>
          <LocaleLink href={routes.buildTrip} className={buttonClasses("light", "lg", "shrink-0 gap-2 self-start lg:self-center")}>
            {copy.cta}
            <ArrowRight aria-hidden className="size-4" />
          </LocaleLink>
        </div>
      </div>
    </section>
  );
}
