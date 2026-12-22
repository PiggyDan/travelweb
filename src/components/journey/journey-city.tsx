"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { useT } from "@/components/providers/preferences-provider";
import { LocaleLink } from "@/components/shared/locale-link";
import { Reveal } from "@/components/ui/reveal";
import { routes } from "@/lib/routes";
import type { ImageAsset } from "@/types/common";

/**
 * Chapter three: Ulaanbaatar. A full-bleed city frame that the visitor drives
 * into (it widens from an inset "windscreen" to full bleed), then what can be
 * booked in the city.
 */
export function JourneyCity({ city, stay }: { city: ImageAsset; stay: ImageAsset }) {
  const t = useT();
  const c = t.journey.city;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const inset = useTransform(scrollYProgress, [0, 0.45], ["8%", "0%"]);
  const radius = useTransform(scrollYProgress, [0, 0.45], ["2rem", "0rem"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  const clipPath = useTransform(inset, (v) => `inset(${v} ${v} 0 ${v} round 0)`);

  const services = [
    { key: "stay" as const, href: routes.stays, cta: c.stayCta },
    { key: "explore" as const, href: routes.book({ kind: "experience", item: "ulaanbaatar-city-day" }), cta: c.exploreCta },
    { key: "eat" as const, href: routes.partners, cta: c.partnerCta },
  ];

  return (
    <section data-chapter="city" aria-labelledby="city-title" className="relative bg-felt-100">
      <div ref={ref} data-header-overlay="clear" className="relative h-[85svh] overflow-hidden bg-sky-950 sm:h-[110svh]">
        <motion.div style={{ clipPath, borderRadius: radius }} className="absolute inset-0 overflow-hidden">
          <motion.div style={{ scale }} className="absolute inset-0 will-change-transform">
            <Image src={city.src} alt={city.alt} fill sizes="100vw" className="object-cover" />
          </motion.div>
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-sky-950/90 via-sky-950/10 to-sky-950/40" />
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[90rem] px-5 pb-14 text-white sm:px-8 sm:pb-20 lg:px-12">
          <Reveal>
            <p className="eyebrow text-copper-300">{c.eyebrow}</p>
            <h2 id="city-title" className="mt-5 max-w-4xl font-display text-5xl leading-[0.98] font-light tracking-tight text-balance sm:text-7xl lg:text-8xl">
              {c.title}
            </h2>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto grid max-w-[90rem] gap-16 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12 lg:px-12">
        <Reveal className="lg:col-span-5">
          <p className="font-display text-2xl leading-relaxed font-light text-sky-950 sm:text-3xl">{c.body}</p>
          <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <Image src={stay.src} alt={stay.alt} fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
        <ul className="lg:col-span-6 lg:col-start-7">
          {services.map(({ key, href, cta }, index) => (
            <Reveal as="li" key={key} delay={index * 0.08} className="border-t border-sand-300 last:border-b">
              <LocaleLink href={href} className="group grid gap-4 py-9 sm:grid-cols-[3rem_minmax(0,1fr)] sm:items-start">
                <span className="font-display text-lg text-copper-600">{String(index + 1).padStart(2, "0")}</span>
                <span className="min-w-0">
                  <span className="block font-display text-3xl font-light text-sky-950">{c.services[key].title}</span>
                  <span className="mt-3 block max-w-md leading-relaxed text-charcoal-600">{c.services[key].body}</span>
                </span>
                <span className="inline-flex items-center gap-2 text-[0.6875rem] font-semibold tracking-[0.18em] text-sky-950 uppercase sm:col-start-2">
                  {cta}
                  <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </LocaleLink>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
