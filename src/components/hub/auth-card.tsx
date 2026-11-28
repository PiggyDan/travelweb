import type { ReactNode } from "react";

/** Centred glass card with the STEPPEUM emblem, for sign-in, invitation and reset pages. */
export function AuthCard({ title, subtitle, children }: { title: string; subtitle?: ReactNode; children: ReactNode }) {
  return (
    <main className="flex min-h-svh items-center justify-center p-5">
      <div className="glass glass-strong w-full max-w-sm p-8">
        {/* eslint-disable-next-line @next/next/no-img-element -- static brand emblem */}
        <img src="/brand/steppeum-icon.png" alt="STEPPEUM — Discover Mongolia Beyond the Horizon" width={120} height={64} className="mx-auto h-16 w-auto object-contain" />
        <p className="mt-4 text-center font-[family-name:var(--font-fraunces)] text-sm tracking-[0.32em] text-[var(--hub-gold)]">STEPPEUM</p>
        <p className="text-center text-[0.6rem] font-semibold tracking-[0.32em] text-[var(--hub-text-3)]">BUSINESS HUB</p>
        <h1 className="hub-title mt-6 text-center text-2xl text-white">{title}</h1>
        {subtitle && <div className="mt-2 text-center text-sm text-[var(--hub-text-2)]">{subtitle}</div>}
        <div className="mt-7">{children}</div>
      </div>
    </main>
  );
}
