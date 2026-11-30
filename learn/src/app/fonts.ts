import { Fraunces, Lora, Manrope, Noto_Sans_Mongolian } from "next/font/google";

// Same brand fonts as steppeum.com. Cyrillic subsets are needed for Mongolian text.
export const display = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", axes: ["opsz"], display: "swap" });
export const sans = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-manrope", display: "swap" });

// Fraunces has no Cyrillic. Lora is loaded for the Cyrillic range only, so Mongolian headings get a matching serif.
export const displayCyrillic = Lora({ subsets: ["cyrillic"], variable: "--font-lora", display: "swap" });

// Traditional Mongolian script (vertical, joined letters). Only fetched on pages that use it.
export const mongolScript = Noto_Sans_Mongolian({ weight: "400", subsets: ["mongolian"], variable: "--font-mongol", display: "swap", preload: false });
