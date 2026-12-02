"use client";

import { Check, CheckCircle2, Circle, CircleDashed, Download, Lock, Mic, RotateCcw, Volume2, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import type { CourseOutline } from "@/content/outline";
import type { Bi, Lesson, LessonBlock, Locale, Media, Quiz, Subject } from "@/content/types";
import { href, t } from "@/lib/i18n";
import { lessonKey, markComplete, markIncomplete, recordQuiz, useProgress } from "@/lib/progress";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { useLocale } from "./locale-provider";
import { NameWriter } from "./name-writer";

const other = (l: Locale): Locale => (l === "en" ? "mn" : "en");

/** Voices for "Listen". Mongolian is left out: almost no device has a Mongolian voice. */
const VOICE: Partial<Record<Subject, string>> = { en: "en-US", zh: "zh-CN", ko: "ko-KR", ru: "ru-RU", de: "de-DE", nl: "nl-NL", es: "es-ES" };
const noop = () => () => {};

/** Reads `text` aloud with the device's own text-to-speech voice. Hidden where there is none. */
function Listen({ text, lang }: { text: string; lang: Subject }) {
  const { d } = useLocale();
  const supported = useSyncExternalStore(noop, () => "speechSynthesis" in window, () => false);
  const voice = VOICE[lang];
  if (!supported || !voice) return null;
  function speak() {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice!;
    u.rate = 0.85;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }
  return (
    <button type="button" onClick={speak} aria-label={`${d.lesson.listen}: ${text}`} title={d.lesson.listen} className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-accent hover:bg-accent-soft">
      <Volume2 className="size-4" aria-hidden />
    </button>
  );
}

/** Text in the reader's language, optionally followed by the other language. */
function BiText({ value, both, className, as: Tag = "div" }: { value: Bi; both: boolean; className?: string; as?: "div" | "h2" | "p" | "figcaption" }) {
  const { locale } = useLocale();
  const paragraphs = (s: string) => s.split("\n\n").map((p, i) => <p key={i}>{p}</p>);
  if (Tag !== "div") {
    return (
      <Tag className={className}>
        {t(value, locale)}
        {both && (
          <span lang={other(locale)} className="mt-1 block text-[0.85em] font-normal text-ink-3">
            {t(value, other(locale))}
          </span>
        )}
      </Tag>
    );
  }
  return (
    <div className={className}>
      <div className="prose-lesson">{paragraphs(t(value, locale))}</div>
      {both && (
        <div lang={other(locale)} className="prose-lesson mt-4 border-l-2 border-line-2 pl-4 text-ink-3">
          {paragraphs(t(value, other(locale)))}
        </div>
      )}
    </div>
  );
}

function Block({ block, both, lang }: { block: LessonBlock; both: boolean; lang: Subject }) {
  const { locale } = useLocale();
  switch (block.type) {
    case "text":
      return (
        <section>
          {block.title && <BiText as="h2" value={block.title} both={both} className="display mb-4 text-2xl text-ink md:text-[1.75rem]" />}
          <BiText value={block.body} both={both} className="text-[1.05rem] text-ink-2" />
        </section>
      );
    case "note":
      return <BiText value={block.body} both={both} className="rounded-xl border-l-4 border-accent bg-accent-soft/60 px-5 py-4 text-ink-2" />;
    case "image":
      return (
        <figure>
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-paper-2">
            <Image src={block.src} alt={t(block.alt, locale)} fill sizes="(min-width: 1024px) 48rem, 100vw" className="object-cover" />
          </div>
          {block.caption && <BiText as="figcaption" value={block.caption} both={both} className="mt-2.5 text-sm text-ink-3" />}
        </figure>
      );
    case "script":
      return (
        <section>
          <BiText as="h2" value={block.title} both={both} className="display mb-5 text-2xl text-ink md:text-[1.75rem]" />
          <ul className="flex flex-wrap gap-3">
            {block.items.map((item) => (
              <li key={item.script + item.cyrillic} className="flex w-32 flex-col items-center rounded-xl border border-line bg-card px-3 py-4 text-center">
                <span lang="mn-Mong" className="mongol-script h-28 text-4xl text-ink">
                  {item.script}
                </span>
                <span lang="mn" className="mt-3 block text-base font-semibold text-ink">{item.cyrillic}</span>
                <span className="block text-xs font-semibold text-accent">{item.latin}</span>
                {item.meaning && <span className="mt-1 block text-xs leading-snug text-ink-3">{t(item.meaning, locale)}</span>}
              </li>
            ))}
          </ul>
          {block.note && <BiText value={block.note} both={both} className="mt-4 text-sm text-ink-3" />}
        </section>
      );
    case "nameWriter":
      return <NameWriter />;
    case "letters":
      return (
        <section>
          <BiText as="h2" value={block.title} both={both} className="display mb-5 text-2xl text-ink md:text-[1.75rem]" />
          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
            {block.items.map((item) => (
              <li key={item.letter} className="rounded-xl border border-line bg-card px-4 py-3">
                <span lang={lang} className="block font-display text-2xl text-ink">
                  {item.letter}
                </span>
                <span className="mt-0.5 block text-sm font-semibold text-accent">{item.latin}</span>
                {item.hint && <span className="mt-1 block text-xs leading-snug text-ink-3">{t(item.hint, locale)}</span>}
              </li>
            ))}
          </ul>
        </section>
      );
  }
}

/** `lang`: the language the course teaches, for the word lists and examples. */
export function LessonContent({ lesson, lang = "mn" }: { lesson: Lesson; lang?: Subject }) {
  const { locale, d } = useLocale();
  const [both, setBoth] = useState(false);
  return (
    <div className="space-y-12">
      <label className="flex w-fit cursor-pointer items-center gap-2.5 text-sm text-ink-2">
        <input type="checkbox" checked={both} onChange={(e) => setBoth(e.target.checked)} className="size-4 accent-[var(--color-accent)]" />
        {d.lesson.showBoth}
      </label>

      {lesson.blocks.map((block, i) => (
        <Block key={i} block={block} both={both} lang={lang} />
      ))}

      {lesson.vocabulary.length > 0 && (
        <section aria-labelledby="vocab">
          <h2 id="vocab" className="display mb-5 text-2xl text-ink md:text-[1.75rem]">
            {d.lesson.vocabulary}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-line bg-card">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line text-xs tracking-wide text-ink-3 uppercase">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">{d.lesson.subjects[lang]}</th>
                  <th scope="col" className="px-5 py-3 font-semibold">{d.lesson.reading}</th>
                  <th scope="col" className="px-5 py-3 font-semibold">{d.lesson.meaning}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {lesson.vocabulary.map((v) => (
                  <tr key={v.mn}>
                    <td lang={lang} className="px-5 py-3.5 font-display text-lg text-ink">
                      <span className="flex items-center gap-1.5">{v.mn}<Listen text={v.mn} lang={lang} /></span>
                    </td>
                    <td className="px-5 py-3.5 text-accent italic">{v.latin}</td>
                    <td className="px-5 py-3.5 text-ink-2">
                      {v.meaning ? t(v.meaning, locale) : v.en}
                      {v.note && <span className="block text-xs text-ink-3">{t(v.note, locale)}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {lesson.examples.length > 0 && (
        <section aria-labelledby="examples">
          <h2 id="examples" className="display mb-5 text-2xl text-ink md:text-[1.75rem]">
            {d.lesson.examples}
          </h2>
          <ul className="space-y-3">
            {lesson.examples.map((ex) => (
              <li key={ex.mn} className="rounded-2xl border border-line bg-card px-5 py-4">
                <p lang={lang} className="flex items-center gap-2 font-display text-xl text-ink">{ex.mn}<Listen text={ex.mn} lang={lang} /></p>
                <p className="mt-1 text-sm text-accent italic">{ex.latin}</p>
                <p className="mt-1 text-sm text-ink-2">{ex.meaning ? t(ex.meaning, locale) : ex.en}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Courses in other languages have "Listen" on every word instead of an empty recordings box. */}
      {(lang === "mn" || lesson.media.length > 0) && <MediaSection media={lesson.media} />}

      {lesson.resources.length > 0 && (
        <section aria-labelledby="resources">
          <h2 id="resources" className="display mb-5 text-2xl text-ink">{d.lesson.resources}</h2>
          <ul className="space-y-2">
            {lesson.resources.map((r) => (
              <li key={r.url}>
                <a href={r.url} download className="flex items-center gap-3 rounded-xl border border-line bg-card px-4 py-3 text-sm hover:border-line-2">
                  <Download className="size-4 text-accent" aria-hidden />
                  <span className="flex-1 text-ink">{t(r.title, locale)}</span>
                  <span className="text-xs text-ink-3 uppercase">{r.format}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

/** Real recordings only. With none uploaded yet, we say so instead of showing a fake player. */
function MediaSection({ media }: { media: Media[] }) {
  const { locale, d } = useLocale();
  return (
    <section aria-labelledby="media">
      <h2 id="media" className="display mb-5 text-2xl text-ink md:text-[1.75rem]">
        {d.lesson.media}
      </h2>
      {media.length === 0 ? (
        <p className="flex items-center gap-3 rounded-2xl border border-dashed border-line-2 px-5 py-5 text-sm text-ink-3">
          <Mic className="size-4 shrink-0" aria-hidden /> {d.lesson.noAudio}
        </p>
      ) : (
        <ul className="space-y-4">
          {media.map((m) => (
            <li key={m.url} className="rounded-2xl border border-line bg-card p-4">
              <p className="mb-3 text-sm font-semibold text-ink">{t(m.title, locale)}</p>
              {m.kind === "youtube" ? (
                <div className="relative aspect-video overflow-hidden rounded-xl bg-paper-2">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(m.url)}?rel=0`}
                    title={t(m.title, locale)}
                    loading="lazy"
                    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="absolute inset-0 size-full"
                  />
                </div>
              ) : m.kind === "audio" ? (
                <audio controls preload="none" src={m.url} className="w-full" />
              ) : (
                <video controls preload="metadata" src={m.url} className="w-full rounded-xl" />
              )}
              {m.credit && (
                <p className="mt-2 text-xs text-ink-3">
                  {m.source ? (
                    <a href={m.source} target="_blank" rel="noopener noreferrer" className="hover:text-accent hover:underline">
                      {m.credit}
                    </a>
                  ) : (
                    m.credit
                  )}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function LessonQuiz({ quiz, courseSlug, lessonSlug }: { quiz: Quiz; courseSlug: string; lessonSlug: string }) {
  const { locale, d } = useLocale();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const progress = useProgress();
  const best = progress.quizzes[lessonKey(courseSlug, lessonSlug)];

  const score = quiz.questions.filter((q) => answers[q.id] === q.answer).length;
  const percent = Math.round((score / quiz.questions.length) * 100);
  const allAnswered = quiz.questions.every((q) => answers[q.id] !== undefined);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!allAnswered) return;
    setSubmitted(true);
    recordQuiz(courseSlug, lessonSlug, score, quiz.questions.length);
  }

  return (
    <section aria-labelledby="quiz" className="rounded-[1.5rem] border border-line bg-card p-6 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="quiz" className="display text-2xl text-ink md:text-[1.75rem]">
          {d.lesson.quiz}: {t(quiz.title, locale)}
        </h2>
        {best && !submitted && (
          <p className="text-sm text-ink-3">
            {d.lesson.score}: {best.best}/{best.total}
          </p>
        )}
      </div>
      <form onSubmit={submit} className="mt-6 space-y-7">
        {quiz.questions.map((q, qi) => {
          const chosen = answers[q.id];
          return (
            <fieldset key={q.id} disabled={submitted}>
              <legend className="font-semibold text-ink">
                {qi + 1}. {t(q.prompt, locale)}
              </legend>
              <div className="mt-3 grid gap-2">
                {q.options.map((option, oi) => {
                  const isChosen = chosen === oi;
                  const isRight = q.answer === oi;
                  return (
                    <label
                      key={oi}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors",
                        !submitted && (isChosen ? "border-accent bg-accent-soft/60" : "border-line hover:border-line-2"),
                        submitted && isRight && "border-good bg-good-soft",
                        submitted && isChosen && !isRight && "border-bad bg-bad-soft",
                        submitted && !isChosen && !isRight && "border-line opacity-70",
                      )}
                    >
                      <input type="radio" name={q.id} checked={isChosen} onChange={() => setAnswers((a) => ({ ...a, [q.id]: oi }))} className="size-4 accent-[var(--color-accent)]" />
                      <span className="flex-1 text-ink">{t(option, locale)}</span>
                      {submitted && isRight && (
                        <span className="flex items-center gap-1 text-xs font-semibold text-good">
                          <Check className="size-3.5" aria-hidden /> {d.lesson.correct}
                        </span>
                      )}
                      {submitted && isChosen && !isRight && (
                        <span className="flex items-center gap-1 text-xs font-semibold text-bad">
                          <X className="size-3.5" aria-hidden /> {d.lesson.incorrect}
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
              {submitted && q.explanation && <p className="mt-2 text-sm text-ink-3">{t(q.explanation, locale)}</p>}
            </fieldset>
          );
        })}

        {submitted ? (
          <div className="flex flex-wrap items-center gap-4 border-t border-line pt-6" aria-live="polite">
            <p className="text-lg text-ink">
              {d.lesson.score}: <strong>{score}/{quiz.questions.length}</strong> ({percent}%)
            </p>
            <p className={cn("chip", percent >= quiz.passPercent ? "bg-good-soft text-good" : "bg-ochre-soft text-ochre")}>{percent >= quiz.passPercent ? d.lesson.passed : d.lesson.notPassed}</p>
            <button
              type="button"
              className="btn btn-secondary ml-auto"
              onClick={() => {
                setSubmitted(false);
                setAnswers({});
              }}
            >
              <RotateCcw className="size-4" aria-hidden /> {d.lesson.retry}
            </button>
          </div>
        ) : (
          <button type="submit" className="btn btn-primary" disabled={!allAnswered}>
            {d.lesson.check}
          </button>
        )}
      </form>
    </section>
  );
}

export function CompleteButton({ courseSlug, lessonSlug }: { courseSlug: string; lessonSlug: string }) {
  const { d } = useLocale();
  const progress = useProgress();
  const done = Boolean(progress.completed[lessonKey(courseSlug, lessonSlug)]);
  return (
    <button
      type="button"
      aria-pressed={done}
      onClick={() => (done ? markIncomplete(courseSlug, lessonSlug) : markComplete(courseSlug, lessonSlug))}
      className={cn("btn", done ? "border border-good bg-good-soft text-good" : "btn-primary")}
    >
      {done ? <CheckCircle2 className="size-4" aria-hidden /> : <Circle className="size-4" aria-hidden />}
      {done ? d.lesson.completed : d.lesson.complete}
    </button>
  );
}

/** Tells signed-out learners their progress only lives in this browser. */
export function GuestProgressNote() {
  const { d } = useLocale();
  const progress = useProgress();
  const session = useSession();
  if (session.status !== "anon" || progress.source !== "browser") return null;
  return <p className="mt-4 max-w-md text-center text-xs text-ink-3">{d.student.guestProgress}</p>;
}

/** Course outline beside the lesson, with the learner's completion ticks. */
export function LessonOutline({ course, current, enrolled = false }: { course: CourseOutline; current: string; enrolled?: boolean }) {
  const { locale, d } = useLocale();
  const progress = useProgress();
  return (
    <nav aria-label={d.lesson.contents} className="text-sm">
      <p className="eyebrow">{d.lesson.contents}</p>
      <ol className="mt-4 space-y-5">
        {course.modules.map((module) => (
          <li key={module.slug}>
            <p className="text-xs font-semibold text-ink-3">
              {String(module.number).padStart(2, "0")} · {t(module.title, locale)}
            </p>
            <ul className="mt-1.5 space-y-0.5">
              {module.lessons.map((lesson) => {
                const done = Boolean(progress.completed[lessonKey(course.slug, lesson.slug)]);
                const isCurrent = lesson.slug === current;
                const planned = lesson.status === "planned";
                const Icon = done ? CheckCircle2 : planned ? CircleDashed : !lesson.free && !enrolled ? Lock : Circle;
                const inner = (
                  <>
                    <Icon className={cn("mt-0.5 size-3.5 shrink-0", done ? "text-good" : "text-ink-3")} aria-hidden />
                    <span>{t(lesson.title, locale)}</span>
                    {done && <span className="sr-only">({d.lesson.completed})</span>}
                  </>
                );
                return (
                  <li key={lesson.slug}>
                    {planned ? (
                      <span className="flex gap-2 rounded-lg px-2 py-1.5 text-ink-3/80">{inner}</span>
                    ) : (
                      <Link
                        href={href(locale, `/learn/${course.slug}/${lesson.slug}`)}
                        aria-current={isCurrent ? "page" : undefined}
                        className={cn("flex gap-2 rounded-lg px-2 py-1.5", isCurrent ? "bg-paper-2 font-semibold text-ink" : "text-ink-2 hover:bg-paper-2/60 hover:text-ink")}
                      >
                        {inner}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </nav>
  );
}
