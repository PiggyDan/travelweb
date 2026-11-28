import { Fraunces, Manrope } from "next/font/google";

/** Brand fonts, shared by the public site and admin root layouts. */

export const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  // Optical size is applied automatically (font-optical-sizing: auto) and shapes the display type.
  // The SOFT axis was never used and only made the file larger.
  axes: ["opsz"],
  display: "swap",
});

export const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});
