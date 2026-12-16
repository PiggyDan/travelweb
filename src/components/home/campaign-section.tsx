import { ArrowUpRight, Trophy } from "lucide-react";
import Image from "next/image";
import { buttonClasses } from "@/components/ui/button";
import type { ImageAsset } from "@/types/common";

export interface CampaignCopy {
  eyebrow: string;
  title: string;
  body: string;
  steps: string[];
  closes: string;
  cta: string;
  note: string;
}

/**
 * Home page section for Learn & Win, shown only while entries are open (see services/campaign).
 * It opens the page, above the journey, so it is dark and leaves room for the fixed, transparent header.
 */
export function CampaignSection({ copy, href, image }: { copy: CampaignCopy; href: string; image: ImageAsset }) {
  return (
    <section aria-labelledby="campaign-title" className="bg-sky-950 pt-24 pb-10 sm:pt-28 sm:pb-14">
      <div className="mx-auto max-w-[90rem] px-4 sm:px-8 lg:px-12">
        <div className="grid overflow-hidden rounded-[1.5rem] bg-sky-900 text-felt-100 ring-1 ring-white/10 lg:grid-cols-2">
          <div className="relative min-h-64 lg:min-h-full">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="p-8 sm:p-10 lg:p-14">
            <p className="eyebrow mb-3 flex items-center gap-2 text-copper-300">
              <Trophy aria-hidden className="size-4" strokeWidth={1.5} />
              {copy.eyebrow}
            </p>
            <h2 id="campaign-title" className="font-display text-3xl leading-[1.05] font-light tracking-tight text-balance text-white sm:text-5xl">
              {copy.title}
            </h2>
            <p className="mt-5 text-sm leading-6 text-sky-100 sm:text-base">{copy.body}</p>
            <ol className="mt-6 space-y-3">
              {copy.steps.map((step, i) => (
                <li key={step} className="flex gap-3 text-sm leading-6 text-sky-100 sm:text-base">
                  <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-full bg-copper-400 text-xs font-semibold text-sky-950">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <p className="mt-6 font-medium text-copper-300">{copy.closes}</p>
            <a href={href} className={buttonClasses("light", "lg", "mt-6 gap-2")}>
              {copy.cta}
              <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
            </a>
            <p className="mt-4 text-xs text-sky-200">{copy.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
