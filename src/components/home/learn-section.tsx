import { ArrowUpRight, GraduationCap } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Doorway to STEPPEUM Learn, the education site at learn.steppeum.com. */
export function LearnSection({ t, href }: { t: Dictionary; href: string }) {
  return (
    <section aria-labelledby="learn-title" className="bg-sky-950 py-24 text-felt-50 sm:py-32">
      <Container>
        <Reveal className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow inline-flex items-center gap-2 text-copper-300">
              <GraduationCap aria-hidden className="size-4" strokeWidth={1.5} />
              {t.home.learnEyebrow}
            </p>
            <h2 id="learn-title" className="mt-5 font-display text-4xl leading-[1.05] font-light tracking-tight text-balance text-white sm:text-6xl">
              {t.home.learnTitle}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sky-100">{t.home.learnBody}</p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <ButtonLink href={href} variant="light" className="gap-2">
              {t.home.learnCta}
              <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
