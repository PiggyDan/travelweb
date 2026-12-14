import { Price } from "@/components/shared/price";
import { ButtonLink } from "@/components/ui/button";
import { getDictionary } from "@/i18n/server";
import { routes } from "@/lib/routes";
import type { Tour } from "@/types/tour";

/**
 * Bottom CTA for small screens. It is `sticky` (not `fixed`) inside the tour
 * content wrapper, so it follows the reader through the itinerary but stops
 * before related tours and the footer instead of covering them.
 */
export async function MobileBookingBar({ tour }: { tour: Tour }) {
  const t = await getDictionary();
  return (
    <div className="sticky bottom-0 z-30 -mx-5 mt-10 border-t border-sand-300 bg-felt-50/95 px-5 py-3 backdrop-blur-md sm:-mx-8 sm:px-8 lg:hidden">
      {/* Right padding keeps the button clear of the floating chat bubble. */}
      <div className="flex items-center justify-between gap-4 pr-16">
        <p className="text-xs text-charcoal-500">
          {tour.priceFrom ? t.common.from : null}
          {tour.priceFrom ? (
            <Price usd={tour.priceFrom.amount} className="block font-display text-xl leading-tight text-sky-950" />
          ) : (
            <span className="block font-display text-xl leading-tight text-sky-950">{t.tour.catalog.requestQuote}</span>
          )}
        </p>
        <ButtonLink href={routes.book({ kind: "tour", item: tour.slug })} variant="dark" size="md">
          {t.booking.requestThis}
        </ButtonLink>
      </div>
    </div>
  );
}
