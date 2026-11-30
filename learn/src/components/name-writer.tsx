"use client";

import { useMemo, useState } from "react";
import { useLocale } from "./locale-provider";

/*
 * Spells a name in the traditional Mongolian script, sound by sound.
 *
 * This is a phonetic helper, not a dictionary: traditional spelling often differs from modern
 * Cyrillic (Бат is written Batu, long vowels are spelled differently, and so on). The lesson shows
 * the correct traditional spelling of common Mongolian names; this tool is for practice, and the
 * page says so. The font joins the letters and picks each letter's initial/medial/final form.
 */

type Unit = { from: string; script: string; sound: string };

// Mongolian Cyrillic → traditional letters (Unicode Mongolian block).
const CYRILLIC: Record<string, [string, string]> = {
  а: ["ᠠ", "a"], б: ["ᠪ", "b"], в: ["ᠸ", "v/w"], г: ["ᠭ", "g"], д: ["ᠳ", "d"], е: ["ᠶᠡ", "ye"], ё: ["ᠶᠣ", "yo"],
  ж: ["ᠵ", "j"], з: ["ᠵ", "dz"], и: ["ᠢ", "i"], й: ["ᠢ", "i"], к: ["ᠺ", "k"], л: ["ᠯ", "l"], м: ["ᠮ", "m"],
  н: ["ᠨ", "n"], о: ["ᠣ", "o"], ө: ["ᠥ", "ö"], п: ["ᠫ", "p"], р: ["ᠷ", "r"], с: ["ᠰ", "s"], т: ["ᠲ", "t"],
  у: ["ᠤ", "u"], ү: ["ᠦ", "ü"], ф: ["ᠹ", "f"], х: ["ᠬ", "kh"], ц: ["ᠴ", "ts"], ч: ["ᠴ", "ch"], ш: ["ᠱ", "sh"],
  щ: ["ᠱ", "sh"], ы: ["ᠢ", "i"], ь: ["ᠢ", "i"], э: ["ᠡ", "e"], ю: ["ᠶᠤ", "yu"], я: ["ᠶᠠ", "ya"],
};

// Latin → traditional letters. Two-letter sounds are matched first.
const LATIN_PAIRS: Record<string, [string, string]> = {
  kh: ["ᠬ", "kh"], ch: ["ᠴ", "ch"], sh: ["ᠱ", "sh"], ts: ["ᠴ", "ts"], ph: ["ᠹ", "f"], th: ["ᠲ", "t"],
};
const LATIN: Record<string, [string, string]> = {
  a: ["ᠠ", "a"], b: ["ᠪ", "b"], c: ["ᠺ", "k"], d: ["ᠳ", "d"], e: ["ᠡ", "e"], f: ["ᠹ", "f"], g: ["ᠭ", "g"],
  h: ["ᠬ", "h"], i: ["ᠢ", "i"], j: ["ᠵ", "j"], k: ["ᠺ", "k"], l: ["ᠯ", "l"], m: ["ᠮ", "m"], n: ["ᠨ", "n"],
  o: ["ᠣ", "o"], p: ["ᠫ", "p"], q: ["ᠺ", "k"], r: ["ᠷ", "r"], s: ["ᠰ", "s"], t: ["ᠲ", "t"], u: ["ᠤ", "u"],
  v: ["ᠸ", "v"], w: ["ᠸ", "w"], x: ["ᠺᠰ", "ks"], y: ["ᠶ", "y"], z: ["ᠵ", "z"], ö: ["ᠥ", "ö"], ü: ["ᠦ", "ü"],
};
const VOWEL_SCRIPT = new Set(["ᠠ", "ᠡ", "ᠢ", "ᠣ", "ᠤ", "ᠥ", "ᠦ"]);

export function spellName(name: string): Unit[][] {
  return name
    .toLowerCase()
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((word) => {
      const units: Unit[] = [];
      for (let i = 0; i < word.length; ) {
        const pair = word.slice(i, i + 2);
        const hit = LATIN_PAIRS[pair];
        if (hit) {
          units.push({ from: pair, script: hit[0], sound: hit[1] });
          i += 2;
          continue;
        }
        const ch = word[i];
        const map = CYRILLIC[ch] ?? LATIN[ch];
        if (map) {
          const prev = units[units.length - 1];
          // Doubled vowels (аа, oo) are written once here; the lesson explains long vowels.
          if (!(prev && prev.from.at(-1) === ch && VOWEL_SCRIPT.has(map[0]))) units.push({ from: ch, script: map[0], sound: map[1] });
        }
        i += 1;
      }
      return units;
    })
    .filter((w) => w.length > 0);
}

export function NameWriter() {
  const { locale } = useLocale();
  const [name, setName] = useState("");
  const words = useMemo(() => spellName(name.slice(0, 40)), [name]);
  const mn = locale === "mn";

  return (
    <section className="rounded-2xl border border-line bg-card p-6">
      <h2 className="display text-2xl text-ink md:text-[1.75rem]">{mn ? "Нэрээ монгол бичгээр бичих" : "Write your name in Mongolian script"}</h2>
      <p className="mt-2 text-sm text-ink-2">
        {mn
          ? "Нэрээ кирилл эсвэл латин үсгээр, дуудагддагаар нь бичээрэй (дуудагддаггүй үсгийг хасаарай). Үсэг бүрийг монгол бичгийн үсэгт буулгана."
          : "Type your name in Latin or Cyrillic letters, the way it sounds (leave out silent letters: “Nait” for Knight). Each sound is matched to a letter of the traditional script."}
      </p>
      <label className="mt-5 block">
        <span className="mb-1.5 block text-sm font-medium text-ink">{mn ? "Таны нэр" : "Your name"}</span>
        <input className="field" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} placeholder={mn ? "жишээ нь: Номин" : "e.g. Anna or Номин"} autoComplete="off" spellCheck={false} />
      </label>

      {words.length > 0 && (
        <div className="mt-6 grid gap-6 sm:grid-cols-[auto_1fr]">
          <div className="flex min-h-48 justify-center gap-4 rounded-xl bg-paper-2 px-6 py-5" aria-label={mn ? "Монгол бичгээр" : "In Mongolian script"}>
            {words.map((w, i) => (
              <span key={i} lang="mn-Mong" className="mongol-script text-5xl text-ink">
                {w.map((u) => u.script).join("")}
              </span>
            ))}
          </div>
          <ol className="flex flex-wrap content-start gap-2" aria-label={mn ? "Үсэг тус бүр" : "Letter by letter"}>
            {words.flat().map((u, i) => (
              <li key={i} className="flex flex-col items-center rounded-lg border border-line px-2.5 py-2">
                <span lang="mn-Mong" className="mongol-script h-10 text-2xl text-ink">
                  {u.script}
                </span>
                <span className="mt-1 text-xs font-semibold text-accent">{u.sound}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      <p className="mt-6 rounded-xl border-l-4 border-accent bg-accent-soft/60 px-4 py-3 text-sm text-ink-2">
        {mn
          ? "Энэ бол дуудлагаар бичих туслах хэрэгсэл. Уламжлалт бичгийн зөв бичиг нь кириллээс ялгаатай байх нь олон (жишээ нь Бат → «Батu»). Нэрээ гоёл, шивээс, тамга зэрэгт ашиглахаас өмнө монгол бичгийн багшаар шалгуулаарай."
          : "This is a sound-by-sound helper. Traditional spelling often differs from Cyrillic (Бат is written “Batu”, for example). Before you use your name for anything lasting — a gift, a tattoo, a seal — have it checked by a teacher of the script."}
      </p>
    </section>
  );
}
