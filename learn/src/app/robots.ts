import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/i18n";
import { site } from "@/lib/site";

/** Signed-in, checkout and account pages: nothing a search engine or AI assistant should crawl. */
const PRIVATE = [
  "/api/",
  ...LOCALES.flatMap((l) =>
    ["dashboard", "checkout/", "my-learning", "orders", "profile", "progress", "achievements", "login", "register", "forgot-password", "reset-password", "learn-and-win/subscribe"].map(
      (p) => `/${l}/${p}`,
    ),
  ),
];

/**
 * Crawlers named one by one so each is a deliberate decision (names from each company's own crawler
 * documentation, checked 2026-12-21). A named group replaces the "*" group for that bot, so every group
 * repeats the private paths.
 *
 * - Search and answer engines (Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot, PerplexityBot, Applebot)
 *   and user-triggered fetchers (ChatGPT-User, Claude-User, Perplexity-User): allowed, so Steppeum Learn can
 *   appear and be cited in Google, Bing/Copilot, ChatGPT search, Claude, Perplexity and Siri/Spotlight.
 * - Model-training crawlers (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot): allowed today
 *   (the site has always allowed them). This is a separate business choice from search visibility: to opt
 *   out of training, move a name to TRAINING_BLOCKED. Search visibility is unaffected by that.
 */
const SEARCH_AND_USER = ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Applebot", "DuckDuckBot"];
const TRAINING_ALLOWED = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot"];
const TRAINING_BLOCKED: string[] = [];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: [...SEARCH_AND_USER, ...TRAINING_ALLOWED], allow: "/", disallow: PRIVATE },
      ...(TRAINING_BLOCKED.length ? [{ userAgent: TRAINING_BLOCKED, disallow: "/" }] : []),
      { userAgent: "*", allow: "/", disallow: PRIVATE },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
