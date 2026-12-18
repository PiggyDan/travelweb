import type { Subject } from "./types";

/**
 * Text-to-speech voices for lesson audio, per language taught.
 *
 * Source: Microsoft's Azure AI Speech language-support page (text-to-speech tab), read 2026-12-04:
 * https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=tts
 * `verified: "docs"` means the voice is listed there; `scripts/generate-audio.ts --check-voices` asks the
 * Azure voice list with the real key and must pass before a voice is used. Change to "api" once it has.
 *
 * Other providers checked the same day: Amazon Polly has no Mongolian; ElevenLabs lists Mongolian only for
 * its v3/v4 models and its free plan is non-commercial; Google Cloud TTS Mongolian support is unconfirmed.
 */

export type Provider = "azure";

export interface Voice {
  provider: Provider;
  /** BCP 47 locale the voice speaks. */
  locale: string;
  /** Provider's voice id. */
  id: string;
  gender: "female" | "male";
  verified: "docs" | "api";
}

export const VOICES: Record<Subject, { primary: Voice; alternate?: Voice }> = {
  mn: {
    primary: { provider: "azure", locale: "mn-MN", id: "mn-MN-YesuiNeural", gender: "female", verified: "docs" },
    alternate: { provider: "azure", locale: "mn-MN", id: "mn-MN-BataaNeural", gender: "male", verified: "docs" },
  },
  en: {
    primary: { provider: "azure", locale: "en-US", id: "en-US-AvaNeural", gender: "female", verified: "docs" },
    alternate: { provider: "azure", locale: "en-US", id: "en-US-AndrewNeural", gender: "male", verified: "docs" },
  },
  zh: {
    primary: { provider: "azure", locale: "zh-CN", id: "zh-CN-XiaoxiaoNeural", gender: "female", verified: "docs" },
    alternate: { provider: "azure", locale: "zh-CN", id: "zh-CN-YunxiNeural", gender: "male", verified: "docs" },
  },
  ko: {
    primary: { provider: "azure", locale: "ko-KR", id: "ko-KR-SunHiNeural", gender: "female", verified: "docs" },
    alternate: { provider: "azure", locale: "ko-KR", id: "ko-KR-InJoonNeural", gender: "male", verified: "docs" },
  },
  ru: {
    primary: { provider: "azure", locale: "ru-RU", id: "ru-RU-SvetlanaNeural", gender: "female", verified: "docs" },
    alternate: { provider: "azure", locale: "ru-RU", id: "ru-RU-DmitryNeural", gender: "male", verified: "docs" },
  },
  de: {
    primary: { provider: "azure", locale: "de-DE", id: "de-DE-KatjaNeural", gender: "female", verified: "docs" },
    alternate: { provider: "azure", locale: "de-DE", id: "de-DE-ConradNeural", gender: "male", verified: "docs" },
  },
  ja: {
    primary: { provider: "azure", locale: "ja-JP", id: "ja-JP-NanamiNeural", gender: "female", verified: "docs" },
    alternate: { provider: "azure", locale: "ja-JP", id: "ja-JP-KeitaNeural", gender: "male", verified: "docs" },
  },
  es: {
    primary: { provider: "azure", locale: "es-ES", id: "es-ES-ElviraNeural", gender: "female", verified: "docs" },
    alternate: { provider: "azure", locale: "es-ES", id: "es-ES-AlvaroNeural", gender: "male", verified: "docs" },
  },
  fr: {
    primary: { provider: "azure", locale: "fr-FR", id: "fr-FR-DeniseNeural", gender: "female", verified: "docs" },
    alternate: { provider: "azure", locale: "fr-FR", id: "fr-FR-HenriNeural", gender: "male", verified: "docs" },
  },
};
