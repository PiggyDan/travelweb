"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Sticky in-page navigation for the tour page. Highlights the section being
 * read; links are plain anchors, so it also works without JavaScript.
 */
export function TourSectionNav({ label, items }: { label: string; items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items.map((item) => document.getElementById(item.id)).filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className="sticky top-[4.5rem] z-20 -mx-5 border-b border-sand-300/70 bg-felt-100/95 backdrop-blur-md sm:top-20 sm:-mx-8 lg:mx-0">
      <ul className="flex gap-1 overflow-x-auto px-5 [scrollbar-width:none] sm:px-8 lg:px-0">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              className={cn(
                "relative inline-flex min-h-12 items-center px-3 text-[0.8125rem] whitespace-nowrap transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-copper-600 after:transition-transform",
                active === item.id ? "font-semibold text-sky-950 after:scale-x-100" : "text-charcoal-600 after:scale-x-0 hover:text-sky-950",
              )}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
