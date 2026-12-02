import Image from "next/image";
import Link from "next/link";
import type { Category, Locale } from "@/content/types";
import { href, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Photo tiles linking to category pages. */
export function CategoryTiles({ categories, locale, columns = 5 }: { categories: Category[]; locale: Locale; columns?: 4 | 5 }) {
  return (
    <ul className={cn("mt-8 grid gap-4 sm:grid-cols-2", columns === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4")}>
      {categories.map((c) => (
        <li key={c.slug}>
          <Link href={href(locale, `/${c.slug}`)} className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl bg-ink p-5 text-paper lg:aspect-[3/4]">
            <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover opacity-75 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-65" />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" aria-hidden />
            <span className="relative">
              <span className="block font-display text-2xl">{t(c.title, locale)}</span>
              <span className="mt-1 block text-sm text-paper/80">{t(c.tagline, locale)}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
