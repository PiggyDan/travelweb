import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import { LocaleProvider } from "@/components/locale-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/dictionary";
import { LOCALES, isLocale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { display, displayCyrillic, mongolScript, sans } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const mn = locale === "mn";
  return {
    metadataBase: new URL(site.url),
    title: { default: mn ? "Steppeum Learn — Монгол хэл болон 8 гадаад хэлний онлайн сургалт" : "Steppeum Learn — Learn Mongolian Online, A1 to C2", template: "%s | Steppeum Learn" },
    description: mn
      ? "Монгол хэл, монгол бичиг, түүх, соёлын сургалт, мөн англи, хятад, солонгос, орос, герман, япон, испани, франц хэлний A1–C2 онлайн сургалт монгол тайлбартай."
      : "Learn Mongolian online: six levels from A1 to C2 explained in English, plus courses on the traditional script, history and culture. Free first lessons, one-time prices.",
    applicationName: site.name,
    alternates: { canonical: `/${locale}`, languages: { en: "/en", mn: "/mn", "x-default": "/en" } },
    openGraph: { siteName: site.name, type: "website", locale: mn ? "mn_MN" : "en_US", images: [{ url: "/images/terelj-steppe.jpg" }] },
  };
}

export const viewport: Viewport = { themeColor: "#f7f3ec", colorScheme: "light" };

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDictionary(locale);
  return (
    <html lang={locale} className={`${display.variable} ${displayCyrillic.variable} ${sans.variable} ${mongolScript.variable}`}>
      <body className="flex min-h-svh flex-col antialiased">
        <a href="#main" className="sr-only z-50 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          {d.nav.skip}
        </a>
        <LocaleProvider locale={locale} dictionary={d}>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter locale={locale} />
        </LocaleProvider>
        {/* Vercel Web Analytics: cookieless page-view counts, served from this site's own /_vercel path.
            Only does anything on Vercel deployments; switched on in the project settings. */}
        {process.env.VERCEL && (
          <>
            <Script id="vercel-analytics-queue" strategy="afterInteractive">
              {"window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };"}
            </Script>
            <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
          </>
        )}
      </body>
    </html>
  );
}
