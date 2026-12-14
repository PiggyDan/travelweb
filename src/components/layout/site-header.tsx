"use client";

import { Menu, Search } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useT } from "@/components/providers/preferences-provider";
import { LocaleLink, useLocale } from "@/components/shared/locale-link";
import { buttonClasses } from "@/components/ui/button";
import { localizePath } from "@/lib/i18n";
import type { NavItem } from "@/lib/navigation";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { PreferencesMenu } from "./preferences-menu";
import { SearchDialog } from "./search-dialog";
import { ThemeToggle } from "./theme-toggle";

interface SiteHeaderProps {
  primary: readonly NavItem[];
  secondary: readonly NavItem[];
}

/**
 * Transparent over the hero, deep navy glass once the page scrolls past it — always dark,
 * because the official STEPPEUM logo is gold artwork made for dark backgrounds.
 * Every page begins with a dark hero, so light text is safe at the top.
 * On the home journey it stays transparent (and compact) until the journey ends.
 */
export function SiteHeader({ primary, secondary }: SiteHeaderProps) {
  const t = useT();
  const [tone, setTone] = useState<"clear" | "glass">("clear");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const locale = useLocale();

  useEffect(() => {
    // Fully transparent at the very top of a page and over the cinematic stages
    // (`data-header-overlay="clear"`, which carry their own scrims); everywhere
    // else on dark glass, so it never sits directly on body text.
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = 40;
      const under = Array.from(document.querySelectorAll<HTMLElement>("[data-header-overlay]")).find((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= line && rect.bottom > line + 40;
      });
      const top = window.scrollY <= 24;
      setTone(top || under?.dataset.headerOverlay === "clear" ? "clear" : "glass");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const isActive = useCallback(
    (href: string) => {
      const localized = localizePath(locale, href.split("?")[0] ?? href);
      return pathname === localized || pathname.startsWith(`${localized}/`);
    },
    [locale, pathname],
  );

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const iconButton = "inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-white/10";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500",
          tone === "glass" && "bg-sky-950/90 text-white shadow-[0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md",
          // A soft scrim, so the logo and navigation stay legible over bright photography.
          tone === "clear" && "bg-transparent bg-linear-to-b from-[#03060b]/50 to-transparent text-white",
        )}
      >
        <div className="mx-auto flex h-14 max-w-[90rem] items-center justify-between gap-4 pr-4 pl-2 sm:h-16 sm:pr-8 sm:pl-4 lg:pr-12 lg:pl-5">
          <Logo compact withName />

          <nav aria-label={t.nav.main} className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {/* The Journey Builder is the highlighted button on the right, so it is not repeated in the bar. */}
              {primary.filter((item) => item.href !== routes.buildTrip).map((item) => (
                // "For partners" is for businesses: shown in the bar only on wide screens (it stays in the
                // mobile menu and the footer), so the traveller links fit on a 1280 px laptop.
                <li key={item.href} className={item.href === routes.partners ? "hidden 2xl:block" : undefined}>
                  <LocaleLink
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="relative inline-flex min-h-11 items-center px-2 text-[0.8125rem] font-medium tracking-wide whitespace-nowrap after:absolute after:inset-x-2 2xl:px-3 2xl:after:inset-x-3 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                  >
                    {item.label}
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-0.5 sm:gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t.nav.search}
              aria-haspopup="dialog"
              className={iconButton}
            >
              <Search aria-hidden className="size-5" strokeWidth={1.5} />
            </button>
            <span className="hidden sm:contents">
              <ThemeToggle className="hover:bg-white/10" />
            </span>
            <PreferencesMenu tone="light" className="hidden sm:block" />
            <div className="ml-2 hidden md:block">
              <LocaleLink
                href={routes.buildTrip}
                aria-current={isActive(routes.buildTrip) ? "page" : undefined}
                className={buttonClasses("light", "md", "whitespace-nowrap")}
              >
                {t.nav.buildTrip}
              </LocaleLink>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className={cn(iconButton, "xl:hidden")}
            >
              <Menu aria-hidden className="size-6" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} primary={primary} secondary={secondary} isActive={isActive} />
      <SearchDialog open={searchOpen} onClose={closeSearch} />
    </>
  );
}
