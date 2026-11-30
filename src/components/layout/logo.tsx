import Image from "next/image";
import emblemLogo from "../../../public/brand/steppeum-icon.png";
import { LocaleLink } from "@/components/shared/locale-link";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

/**
 * Steppeum Tour wordmark: widely tracked serif capitals with "TOUR" set small
 * between two hairlines. No emblem — the name carries the brand. Inherits
 * `currentColor`, so it works on dark heroes and the light header alike.
 */
export function Wordmark({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const name = { sm: "text-[1.05rem] tracking-[0.34em]", md: "text-[1.2rem] tracking-[0.36em] sm:text-[1.4rem]", lg: "text-[1.75rem] tracking-[0.38em]" }[size];
  return (
    <span className={cn("inline-flex flex-col items-center leading-none", className)}>
      {/* The trailing letter-spacing is cancelled with negative margin so the word stays optically centred. */}
      <span className={cn("font-display font-normal uppercase", name)} style={{ marginRight: "-0.36em" }}>
        Steppeum
      </span>
      {/* Not rendered in the flex column, but makes the text "Steppeum Tour" for assistive tech and the link's name check. */}{" "}
      <span className="mt-1.5 flex w-full items-center gap-2 text-copper-400">
        <span aria-hidden className="h-px flex-1 bg-current opacity-60" />
        <span className="text-[0.5rem] font-semibold tracking-[0.5em] uppercase sm:text-[0.5625rem]" style={{ marginRight: "-0.5em" }}>
          Tour
        </span>
        <span aria-hidden className="h-px flex-1 bg-current opacity-60" />
      </span>
    </span>
  );
}

export const LOGO_ALT = "STEPPEUM — Discover Mongolia Beyond the Horizon";

/**
 * The official STEPPEUM emblem (gold artwork, supplied as PNG — never redrawn), linking home.
 * Made for dark backgrounds: the header, mobile menu and footer all sit on deep navy.
 * `compact` (header, mobile menu) sizes it for the bar; otherwise (footer) it is larger.
 * `withName` (header, mobile menu only, owner's choice 2026-11-30) sets the STEPPEUM text wordmark
 * beside the emblem; the footer keeps the emblem alone.
 *
 * The horizontal logo (emblem + STEPPEUM wordmark) is not used yet: the file supplied was
 * cropped (the final "M" and the foot of the emblem were cut off). To use it, save the
 * uncropped PNG as /public/brand/steppeum-navbar-logo.png and show it from `sm` up here
 * (an art-directed <picture>, ~200–230 px wide), keeping the emblem on phones.
 */
export function Logo({
  className,
  onClick,
  compact = false,
  withName = false,
}: {
  className?: string;
  onClick?: () => void;
  compact?: boolean;
  withName?: boolean;
}) {
  return (
    <LocaleLink href={routes.home} onClick={onClick} className={cn("inline-flex shrink-0 items-center gap-3", className)}>
      <Image
        src={emblemLogo}
        alt={withName ? "" : LOGO_ALT}
        sizes={compact ? "96px" : "160px"}
        loading="eager"
        className={cn("block w-auto object-contain", compact ? "h-10 sm:h-12" : "h-20")}
      />
      {withName && <Wordmark size="sm" className="sm:[&>span:first-child]:text-[1.2rem]" />}
    </LocaleLink>
  );
}
