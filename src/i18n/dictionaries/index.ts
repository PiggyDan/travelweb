import type { Locale } from "@/types/common";
import { en, type Dictionary } from "./en";
import { ja } from "./ja";
import { ko } from "./ko";
import { mn } from "./mn";
import { ru } from "./ru";
import { zh } from "./zh";

export type { Dictionary };

export const dictionaries: Record<Locale, Dictionary> = { en, mn, ja, ko, zh, ru };
