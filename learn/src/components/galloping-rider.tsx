"use client";

import { useEffect, useRef } from "react";

/**
 * A real galloping horse on a slim horizon fixed to the bottom of the screen (homepage).
 *
 * The frames are Eadweard Muybridge's photographs "The Horse in Motion" (1878, public domain,
 * via Wikimedia Commons), cut out of their backdrop into one sprite (public/images/horse-in-motion.webp).
 * Scroll-driven: scrolling steps through the frames, so the horse gallops only while you scroll; its
 * place along the horizon follows how far down the page you are, and it turns round when you
 * scroll back up. Decorative (aria-hidden); hidden for people who prefer reduced motion.
 */

const FRAMES = 15;
const PX_PER_FRAME = 45;

export function GallopingRider() {
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    let frame = 0;
    let last = window.scrollY;
    let travelled = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (y !== last) {
        el.classList.toggle("is-back", y < last);
        travelled += Math.abs(y - last);
      }
      last = y;
      el.style.setProperty("--ride", String(Math.min(1, Math.max(0, y / max))));
      el.style.setProperty("--frame", String(Math.floor(travelled / PX_PER_FRAME) % FRAMES));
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
  }, []);

  return (
    <div ref={strip} className="steppe-strip" aria-hidden>
      <svg className="steppe-hills" viewBox="0 0 1200 60" preserveAspectRatio="none">
        <path d="M0 48 C 120 30, 220 34, 330 42 S 560 26, 700 38 S 940 28, 1060 40 S 1160 36, 1200 34 L1200 60 L0 60 Z" />
      </svg>
      <div className="steppe-horizon" />
      <div className="rider-track">
        <div className="rider-turn">
          <div className="rider-photo" />
        </div>
      </div>
    </div>
  );
}
