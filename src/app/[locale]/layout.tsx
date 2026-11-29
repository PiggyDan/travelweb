import type { Metadata, Viewport } from "next";
import { ChatWidget } from "@/components/chat/chat-widget";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { themeInitScript } from "@/components/layout/theme-toggle";
import { JsonLd } from "@/components/shared/json-ld";
import { MotionProvider } from "@/components/shared/motion-provider";
import { SmoothScroll } from "@/components/shared/smooth-scroll";
import { localeStaticParams, resolveLocale } from "@/lib/locale-params";
import { buildAlternates } from "@/lib/metadata";
import { PreferencesProvider } from "@/components/providers/preferences-provider";
import { getDictionary } from "@/i18n/server";
import { uiCatalog } from "@/i18n/ui";
import { buildNavigation } from "@/lib/navigation";
import { siteConfig } from "@/lib/site-config";
import { organizationJsonLd } from "@/lib/structured-data";
import { display, sans } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return localeStaticParams();
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: t.meta.siteTitle,
      template: `%s | ${siteConfig.name}`,
    },
    description: t.meta.siteDescription,
    applicationName: siteConfig.name,
    alternates: buildAlternates("/", locale),
    openGraph: {
      siteName: siteConfig.name,
      type: "website",
      images: [{ url: siteConfig.ogImage.src, width: siteConfig.ogImage.width, height: siteConfig.ogImage.height, alt: siteConfig.ogImage.alt }],
    },
    twitter: { card: "summary_large_image" },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#0b1522",
  colorScheme: "light dark",
};

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  const navigation = buildNavigation(t, locale);

  return (
    // The theme script adds `dark` to <html> before hydration.
    <html lang={locale} className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-svh flex-col antialiased">
        <a
          href="#main"
          className="sr-only z-[70] rounded-full bg-felt-50 px-5 py-3 text-sm font-semibold text-sky-950 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          {t.common.skipToContent}
        </a>
        <SmoothScroll />
        <PreferencesProvider locale={locale} dictionary={t} ui={uiCatalog(locale)}>
          <MotionProvider>
            <SiteHeader primary={navigation.primary} secondary={navigation.secondary} />
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter groups={navigation.footer} />
            <ChatWidget />
          </MotionProvider>
        </PreferencesProvider>
        <JsonLd data={organizationJsonLd(locale)} />
      </body>
    </html>
  );
}
