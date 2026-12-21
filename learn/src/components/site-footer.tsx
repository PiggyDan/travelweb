import Image from "next/image";
import Link from "next/link";
import { CATEGORIES } from "@/content/categories";
import type { Locale } from "@/content/types";
import { getDictionary } from "@/lib/dictionary";
import { href, t } from "@/lib/i18n";
import { site } from "@/lib/site";

export function SiteFooter({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <footer className="mt-24 border-t border-line bg-paper-2/60">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <Image src="/steppeum-icon.png" alt="" width={28} height={28} />
            <span className="font-display text-lg">Steppeum Learn</span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-2">{d.footer.tagline}</p>
        </div>
        <div>
          <p className="eyebrow">{d.footer.learn}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={href(locale, `/${c.slug}`)} className="text-ink-2 hover:text-ink">
                  {t(c.title, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">{d.footer.company}</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href={href(locale, "/about")} className="text-ink-2 hover:text-ink">
                {d.nav.about}
              </Link>
            </li>
            <li>
              <Link href={href(locale, "/guides")} className="text-ink-2 hover:text-ink">
                {d.nav.guides}
              </Link>
            </li>
            <li>
              <Link href={href(locale, "/pricing")} className="text-ink-2 hover:text-ink">
                {d.nav.pricing}
              </Link>
            </li>
            <li>
              <Link href={href(locale, "/faq")} className="text-ink-2 hover:text-ink">
                {locale === "mn" ? "Түгээмэл асуулт" : "FAQ"}
              </Link>
            </li>
            <li>
              <Link href={href(locale, "/terms")} className="text-ink-2 hover:text-ink">
                {locale === "mn" ? "Үйлчилгээний нөхцөл" : "Terms of Use"}
              </Link>
            </li>
            <li>
              <Link href={href(locale, "/privacy")} className="text-ink-2 hover:text-ink">
                {locale === "mn" ? "Нууцлалын бодлого" : "Privacy Policy"}
              </Link>
            </li>
            <li>
              <a href={site.mainSite} className="text-ink-2 hover:text-ink">
                {d.footer.travel} ↗
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="text-ink-2 hover:text-ink">
                {site.email}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.adminEmail}`} className="text-ink-2 hover:text-ink">
                {site.adminEmail}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} STEPPEUM. {d.footer.rights}
          </p>
          <p>
            Powered by{" "}
            <a href="https://daniel70.netlify.app" target="_blank" rel="noopener" className="font-medium text-ink-2 underline decoration-ink-3/50 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink">
              Daniel Knight
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
