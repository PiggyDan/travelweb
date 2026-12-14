import { ArrowUpRight } from "lucide-react";
import { LocaleLink } from "@/components/shared/locale-link";
import { Price } from "@/components/shared/price";

export interface FinderOption {
  key: string;
  label: string;
  detail: string;
  href: string;
  count: number;
  priceFromUsd?: number;
}

/**
 * "Find your trip" by length and by style. Every count and "from" price is worked out from the tours on sale,
 * so a bucket with no tours is simply left out.
 */
export function TripFinder({
  eyebrow,
  title,
  groups,
  copy,
}: {
  eyebrow: string;
  title: string;
  groups: { label: string; options: FinderOption[] }[];
  copy: { tours: string; tour: string; from: string; onRequest: string };
}) {
  return (
    <section aria-labelledby="finder-title" className="bg-sand-50 py-20 sm:py-24">
      <div className="mx-auto max-w-[90rem] px-4 sm:px-8 lg:px-12">
        <p className="eyebrow mb-4 text-copper-600">{eyebrow}</p>
        <h2 id="finder-title" className="max-w-2xl font-display text-4xl leading-[1.02] font-light tracking-tight text-sky-950 text-balance sm:text-5xl">
          {title}
        </h2>
        <div className="mt-12 space-y-10">
          {groups.map((group) => {
            const options = group.options.filter((o) => o.count > 0);
            if (options.length === 0) return null;
            return (
              <div key={group.label}>
                <h3 className="mb-4 text-[0.6875rem] font-semibold tracking-[0.18em] text-charcoal-500 uppercase">{group.label}</h3>
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {options.map((o) => (
                    <li key={o.key}>
                      <LocaleLink
                        href={o.href}
                        className="group flex h-full min-h-36 flex-col justify-between rounded-[1.25rem] border border-sand-300/80 bg-white p-6 transition-colors hover:border-sky-950"
                      >
                        <span>
                          <span className="flex items-start justify-between gap-3">
                            <span className="font-display text-2xl text-sky-950">{o.label}</span>
                            <ArrowUpRight aria-hidden className="size-5 shrink-0 text-charcoal-400 transition-colors group-hover:text-copper-600" />
                          </span>
                          <span className="mt-1 block text-sm text-charcoal-600">{o.detail}</span>
                        </span>
                        <span className="mt-6 flex items-baseline justify-between gap-3 text-sm text-charcoal-600">
                          <span>
                            {o.count} {o.count === 1 ? copy.tour : copy.tours}
                          </span>
                          {o.priceFromUsd !== undefined ? (
                            <span>
                              {copy.from} <Price usd={o.priceFromUsd} className="font-display text-lg text-sky-950" />
                            </span>
                          ) : (
                            <span>{copy.onRequest}</span>
                          )}
                        </span>
                      </LocaleLink>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
