# Steppeum Learn — search and AI visibility: manual actions and 90-day plan

Written 2026-12-21 alongside commit a7f7c04 (code changes). Nothing here is done yet unless marked.

## Positioning (decides everything below)

- **Mongolian courses** (A1–C2, script, history, culture, arts) are for learners anywhere, explained in English. Competition for "learn Mongolian online" is thin; this is where Steppeum can realistically rank and be recommended by AI assistants.
- **The eight other languages** are written for Mongolian speakers. Competing for "learn French online" in English against Duolingo, Babbel and others is not realistic, and those courses would confuse English speakers. Target Mongolian-language searches for them instead (the /mn pages and the bilingual guides).

## Manual actions (owner)

| # | Action | Why | Status |
|---|---|---|---|
| 1 | Google Search Console: confirm the steppeum.com **Domain** property covers learn.steppeum.com (the apex TXT record suggests it does); submit https://learn.steppeum.com/sitemap.xml; request indexing for /en/language, /en/faq and the four new Mongolian guides | Google + AI Overviews | Needs manual configuration |
| 2 | Bing Webmaster Tools: sign in, import from Search Console, submit the sitemap | Bing's index feeds Copilot and is one source for ChatGPT search | Needs manual configuration |
| 3 | Vercel → steppeum-learn → enable **Web Analytics** (free tier, no cookies) | Page views, referrers incl. chatgpt.com, perplexity.ai, claude.ai, gemini.google.com | Needs manual configuration |
| 4 | GA4 only if you want conversion funnels; needs a cookie banner for EU visitors | Enrolment-click and purchase tracking | Recommended for later |
| 5 | Decide the AI **training** crawler policy (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot). Currently allowed, as before. Search visibility doesn't depend on it | Business choice | Needs owner decision |
| 6 | Privacy policy and terms for Learn. steppeum.com/privacy doesn't mention Learn accounts, progress or payments | Trust; required in many countries | Needs legal text, not invented by Claude |
| 7 | Azure Speech key for recorded Mongolian audio (`npm run audio` is ready) | The biggest product gap for international learners; every page now honestly says there is no Mongolian audio | Blocked on key |
| 8 | Native-teacher review of Mongolian A1 (then mark `review: "reviewed"`) and a real instructor profile with permission | Credibility; enables the Person/instructor fields | Recommended |
| 9 | Ask the first real buyers for a testimonial, with written permission | Social proof. Never fabricate | Later |

## Off-page: genuine outreach (verify each contact before writing; never pay for links)

- **Mongolian studies**: the Mongolia Society (Bloomington, Indiana); the American Center for Mongolian Studies; university Mongolian programmes (e.g. Indiana University Central Eurasian Studies). Offer the free guides as a learner resource for their "resources" pages.
- **Embassies and cultural centres**: Mongolian embassies' culture sections and Mongolian community associations abroad (heritage learners: children of Mongolians abroad are a real audience for the A1 course).
- **Travel**: Steppeum's own tour customers (pre-trip email linking the travel-phrases guide), travel forums' Mongolia sections, and the main steppeum.com site (link the guides from tour pages).
- **Communities**: Reddit r/languagelearning and r/mongolia. Answer real questions and link a guide only where it truly answers them; read each subreddit's self-promotion rules first. Expat groups in Ulaanbaatar.
- **Video**: turn each guide into a 60–90 s video (alphabet false friends, Nokhoi khorio, script vs Cyrillic) on YouTube Shorts / TikTok / Instagram with the guide URL.
- **Wikipedia/Wikidata**: do not add links to Steppeum yourself (conflict of interest).

## 90-day plan

**Days 1–14**
- Deploy a7f7c04; actions 1–3 above; check robots.txt, /llms.txt, sitemap live.
- Validate a few pages in Google's Rich Results Test (Course, FAQ, Breadcrumb) and the Schema.org validator.
- Link the four Mongolian guides from steppeum.com tour pages (internal authority from the main site).

**Days 15–45**
- Write the next Mongolian guides, one a week, each genuinely useful: Mongolian grammar for beginners (cases and vowel harmony), how to pronounce Mongolian (х, л, ө/ү), Mongolian numbers and money, Mongolian names and how to address people.
- Bilingual starter guide for Japanese (the only language still without one).
- Start the outreach list above; 3–5 personal emails a week.
- Add free lessons to A2 (one per level) if the owner agrees: AI assistants and Google can only recommend what they can read.

**Days 46–90**
- Search Console review: queries with impressions but low CTR → rewrite those titles/descriptions.
- Ask Perplexity, ChatGPT, Claude, Gemini and Copilot the target questions monthly ("best way to learn Mongolian online", "learn traditional Mongolian script") and log whether Steppeum is cited. This is the only honest AI-visibility metric available.
- Recorded Mongolian audio (action 7) and the teacher review (action 8): these change what can truthfully be claimed and are the strongest ranking/recommendation improvements left.

## What cannot be guaranteed

No change guarantees ranking or that any AI assistant will recommend Steppeum. The code makes the site crawlable, unambiguous and quotable; recommendations then depend on usefulness, mentions on other sites, and time (typically weeks to months for a new subdomain).
