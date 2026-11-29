import { Fraunces, Lora, Manrope } from "next/font/google";

// Same brand fonts as steppeum.com. Cyrillic subsets are needed for Mongolian text.
export const display = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", axes: ["opsz"], display: "swap" });
export const sans = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-manrope", display: "swap" });

// Fraunces has no Cyrillic. Lora is loaded for the Cyrillic range only, so Mongolian headings get a matching serif.
export const displayCyrillic = Lora({ subsets: ["cyrillic"], variable: "--font-lora", display: "swap" });
