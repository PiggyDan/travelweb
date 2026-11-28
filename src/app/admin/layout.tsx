import type { Metadata } from "next";
import type { ReactNode } from "react";
import { display, sans } from "../fonts";
import "../globals.css";
import "./hub.css";

/** Root layout for the staff area (STEPPEUM Business Hub). Separate from the public site: no header,
 * footer, chat bubble or locale. Never indexed. */
export const metadata: Metadata = {
  title: { default: "Business Hub", template: "%s · STEPPEUM Business Hub" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="hub min-h-svh antialiased">
        <div aria-hidden className="hub-ambient" />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
