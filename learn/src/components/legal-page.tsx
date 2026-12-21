import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import type { LegalDoc } from "@/content/legal";
import type { Locale } from "@/content/types";
import { href, t } from "@/lib/i18n";

/** Shared layout for /privacy and /terms. */
export function LegalPage({ doc, locale, other }: { doc: LegalDoc; locale: Locale; other: { path: string; label: string } }) {
  const mn = locale === "mn";
  return (
    <>
      <PageIntro eyebrow="Steppeum Learn" title={t(doc.title, locale)} lead={t(doc.summary, locale)}>
        <p className="mt-4 text-sm text-ink-3">
          {mn ? "Сүүлд шинэчилсэн: " : "Last updated: "}
          <time dateTime={doc.updated}>{doc.updated}</time>
        </p>
      </PageIntro>
      <div className="container-page pb-20">
        <div className="max-w-3xl divide-y divide-line border-y border-line">
          {doc.sections.map((s) => (
            <section key={s.heading.en} className="py-7">
              <h2 className="font-display text-2xl text-ink">{t(s.heading, locale)}</h2>
              {s.paragraphs.map((p) => (
                <p key={p.en} className="mt-3 leading-relaxed text-ink-2">
                  {t(p, locale)}
                </p>
              ))}
              {s.list && (
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-ink-2">
                  {s.list.map((item) => (
                    <li key={item.en}>{t(item, locale)}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
          <Link href={href(locale, other.path)} className="text-accent hover:underline">{other.label} →</Link>
          <Link href={href(locale, "/faq")} className="text-accent hover:underline">{mn ? "Түгээмэл асуулт →" : "FAQ →"}</Link>
          <Link href={href(locale, "/pricing")} className="text-accent hover:underline">{mn ? "Үнэ →" : "Pricing →"}</Link>
        </p>
      </div>
    </>
  );
}
