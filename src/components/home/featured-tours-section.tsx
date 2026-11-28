import { TourGrid } from "@/components/tours/tour-grid";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { routes } from "@/lib/routes";
import type { TourSummary } from "@/types/tour";

interface SectionCopy {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
}

export function FeaturedToursSection({ tours, copy }: { tours: readonly TourSummary[]; copy: SectionCopy }) {
  return (
    <section aria-labelledby="tours-title" className="bg-sand-50 py-24 sm:py-32">
      <Container>
        <div className="mb-12 flex flex-col gap-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="tours-title"
            eyebrow={copy.eyebrow}
            title={copy.title}
            description={copy.description}
          />
          <ButtonLink href={routes.tours} variant="outline-dark" className="shrink-0 self-start lg:self-auto">
            {copy.cta}
          </ButtonLink>
        </div>
        <TourGrid tours={tours} />
      </Container>
    </section>
  );
}
