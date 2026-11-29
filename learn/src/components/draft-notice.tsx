import { FilePenLine } from "lucide-react";
import type { Locale } from "@/content/types";
import { getDictionary } from "@/lib/dictionary";
import { cn } from "@/lib/utils";

/** Shown on every course and lesson whose content hasn't been reviewed by a qualified teacher. */
export function DraftNotice({ locale, className }: { locale: Locale; className?: string }) {
  const d = getDictionary(locale);
  return (
    <p role="note" className={cn("flex items-start gap-2.5 rounded-xl border border-ochre/25 bg-ochre-soft px-4 py-3 text-sm text-ink-2", className)}>
      <FilePenLine className="mt-0.5 size-4 shrink-0 text-ochre" aria-hidden />
      <span>
        <strong className="font-semibold text-ochre">{d.draft.label}.</strong> {d.draft.body}
      </span>
    </p>
  );
}
