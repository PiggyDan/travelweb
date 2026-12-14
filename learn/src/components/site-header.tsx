"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { href } from "@/lib/i18n";
import { toursUrl } from "@/content/tours";
import { site } from "@/lib/site";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./language-switcher";
import { useLocale } from "./locale-provider";

export function SiteHeader() {
  const { locale, d } = useLocale();
  const pathname = usePathname();
  const session = useSession();
  const signedIn = session.status === "in";
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  // Close the mobile menu after navigation (render-time reset, no effect needed).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Shown first, before the Tours link.
  const lead = [{ path: "/languages", label: d.nav.languages }];
  const links = [
    { path: "/explore", label: d.nav.explore },
    { path: "/script", label: d.nav.script },
    { path: "/history", label: d.nav.history },
    { path: "/culture", label: d.nav.culture },
    { path: "/arts", label: d.nav.arts },
    { path: "/pricing", label: d.nav.pricing },
    { path: "/learn-and-win", label: "Learn & Win" },
  ];
  const active = (path: string) => pathname === href(locale, path) || pathname.startsWith(`${href(locale, path)}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur supports-[backdrop-filter]:bg-paper/75">
      <div className="container-page flex h-16 items-center gap-4 2xl:gap-6">
        <Link href={href(locale)} className="flex shrink-0 items-center gap-2.5" aria-label="Steppeum Learn">
          <Image src="/steppeum-icon.png" alt="" width={30} height={30} className="size-[30px]" />
          <span className="font-display text-[1.15rem] tracking-tight text-ink">
            Steppeum <span className="text-ink-3">Learn</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden flex-1 items-center gap-0.5 xl:flex">
          {lead.map((link) => (
            <Link
              key={link.path}
              href={href(locale, link.path)}
              aria-current={active(link.path) ? "page" : undefined}
              className={cn(
                "rounded-full px-2 py-1.5 text-[0.85rem] font-medium whitespace-nowrap text-ink-2 transition-colors hover:text-ink 2xl:px-3",
                active(link.path) && "bg-paper-2 text-ink",
              )}
            >
              {link.label}
            </Link>
          ))}
          {/* Steppeum tours on the main site. */}
          <a href={toursUrl(site.mainSite, locale)} className="rounded-full px-2 py-1.5 text-[0.85rem] font-medium whitespace-nowrap text-ink-2 transition-colors hover:text-ink 2xl:px-3">
            {d.nav.tours}
          </a>
          {links.map((link) => (
            <Link
              key={link.path}
              href={href(locale, link.path)}
              aria-current={active(link.path) ? "page" : undefined}
              className={cn(
                "rounded-full px-2 py-1.5 text-[0.85rem] font-medium whitespace-nowrap text-ink-2 transition-colors hover:text-ink 2xl:px-3",
                active(link.path) && "bg-paper-2 text-ink",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <LanguageSwitcher />
          {!signedIn && (
            <Link href={href(locale, "/login")} className="hidden px-3 text-[0.85rem] font-medium whitespace-nowrap text-ink-2 hover:text-ink sm:inline">
              {d.nav.signIn}
            </Link>
          )}
          <Link href={href(locale, signedIn ? "/dashboard" : "/register")} className="btn btn-primary hidden min-h-10 px-4 text-[0.82rem] whitespace-nowrap sm:inline-flex">
            {signedIn ? d.nav.myLearning : d.nav.register}
            {signedIn && session.me.unreadNotifications > 0 && (
              <span className="ml-1 inline-flex min-w-5 items-center justify-center rounded-full bg-ochre px-1.5 text-[0.7rem] text-paper">{session.me.unreadNotifications}</span>
            )}
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-line-2 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? d.nav.close : d.nav.menu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-line bg-paper xl:hidden">
          <ul className="container-page grid gap-1 py-4">
            {lead.map((link) => (
              <li key={link.path}>
                <Link href={href(locale, link.path)} className="block rounded-lg px-3 py-2.5 text-base font-medium text-ink hover:bg-paper-2">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={toursUrl(site.mainSite, locale)} className="block rounded-lg px-3 py-2.5 text-base font-medium text-ink hover:bg-paper-2">
                {d.nav.tours}
              </a>
            </li>
            {links.map((link) => (
              <li key={link.path}>
                <Link href={href(locale, link.path)} className="block rounded-lg px-3 py-2.5 text-base font-medium text-ink hover:bg-paper-2">
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-3 flex gap-2 border-t border-line pt-4">
              {!signedIn && (
                <Link href={href(locale, "/login")} className="btn btn-secondary flex-1">
                  {d.nav.signIn}
                </Link>
              )}
              <Link href={href(locale, signedIn ? "/dashboard" : "/register")} className="btn btn-primary flex-1">
                {signedIn ? d.nav.myLearning : d.nav.register}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
