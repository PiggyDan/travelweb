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

/** Steppeum Tour brand lockup, linking home. */
export function Logo({ className, onClick, compact = false }: { className?: string; onClick?: () => void; compact?: boolean }) {
  return (
    <LocaleLink href={routes.home} onClick={onClick} aria-label="Steppeum Tour — home" className={cn("inline-flex shrink-0", className)}>
      <Wordmark size={compact ? "md" : "lg"} />
    </LocaleLink>
  );
}
