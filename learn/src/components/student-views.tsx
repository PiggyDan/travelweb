"use client";

import { Award, Bell, BookOpen, CheckCircle2, Lock, Receipt, Trophy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { outlineLessons, type CourseOutline } from "@/content/outline";
import { ApiError, api } from "@/lib/api";
import { href, t } from "@/lib/i18n";
import { clearProgress, lessonKey, useProgress, type ProgressState } from "@/lib/progress";
import { refreshSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./language-switcher";
import { useLocale } from "./locale-provider";

export interface OpenOrder {
  reference: string;
  courseSlug: string;
  status: string;
}

function courseStats(course: CourseOutline, p: ProgressState, enrolled: boolean) {
  const all = outlineLessons(course);
  const available = all.filter((x) => x.lesson.status === "draft" && (enrolled || x.lesson.free));
  const done = all.filter((x) => p.completed[lessonKey(course.slug, x.lesson.slug)]);
  const nextUp = available.find((x) => !p.completed[lessonKey(course.slug, x.lesson.slug)]);
  const touched = done.length > 0 || all.some((x) => p.quizzes[lessonKey(course.slug, x.lesson.slug)]);
  return { total: all.length, done: done.length, nextUp, touched };
}

function useFormatDate() {
  const { locale } = useLocale();
  return (iso: string) => new Intl.DateTimeFormat(locale === "mn" ? "mn-MN" : "en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
}

function Heading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mb-8">
      <h1 className="display text-4xl text-ink">{title}</h1>
      {lead && <p className="mt-2 text-ink-2">{lead}</p>}
    </div>
  );
}

function Bar({ value, max, label }: { value: number; max: number; label: string }) {
  const pct = max ? Math.round((value / max) * 100) : 0;
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} className="h-1.5 overflow-hidden rounded-full bg-paper-2">
      <div className="h-full rounded-full bg-accent transition-[width] duration-500" style={{ width: `${pct}%` }} />
    </div>
  );
}

function CourseProgressCard({ course, enrolled, order }: { course: CourseOutline; enrolled: boolean; order?: OpenOrder }) {
  const { locale, d } = useLocale();
  const p = useProgress();
  const s = courseStats(course, p, enrolled);
  return (
    <div className="grid overflow-hidden rounded-2xl border border-line bg-card sm:grid-cols-[11rem_1fr]">
      <div className="relative aspect-[16/9] bg-paper-2 sm:aspect-auto">
        <Image src={course.image} alt="" fill sizes="11rem" className="object-cover" />
      </div>
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-semibold text-ink">{t(course.title, locale)}</p>
          {enrolled && <span className="chip bg-good-soft text-good">{d.student.enrolled}</span>}
          {!enrolled && order && <span className="chip bg-ochre-soft text-ochre">{d.student.pendingOrder}</span>}
        </div>
        <p className="mt-1 text-sm text-ink-3">
          {s.done} / {s.total} {d.course.lessons}
        </p>
        <div className="mt-3">
          <Bar value={s.done} max={s.total} label={t(course.title, locale)} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {s.nextUp && (
            <Link href={href(locale, `/learn/${course.slug}/${s.nextUp.lesson.slug}`)} className="btn btn-primary min-h-10 px-4 text-sm">
              {s.touched ? d.student.continue : d.student.start}: {t(s.nextUp.lesson.title, locale)}
            </Link>
          )}
          {!enrolled && order && (
            <Link href={href(locale, `/orders/${order.reference}`)} className="btn btn-secondary min-h-10 px-4 text-sm">
              {d.student.viewOrder}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line bg-card p-5">
      <dt className="text-sm text-ink-3">{label}</dt>
      <dd className="mt-2 font-display text-4xl text-ink tabular-nums">{value}</dd>
    </div>
  );
}

function EmptyCourses() {
  const { locale, d } = useLocale();
  return (
    <div className="rounded-2xl border border-dashed border-line-2 px-6 py-12 text-center">
      <BookOpen className="mx-auto size-6 text-ink-3" aria-hidden />
      <p className="mt-3 text-ink-2">{d.student.noCourses}</p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <Link href={href(locale, "/free-lessons")} className="btn btn-primary">
          {d.nav.free}
        </Link>
        <Link href={href(locale, "/explore")} className="btn btn-secondary">
          {d.student.browse}
        </Link>
      </div>
    </div>
  );
}

interface CoursesProps {
  courses: CourseOutline[];
  enrollments: string[];
  orders: OpenOrder[];
}

function YourCourses({ courses, enrollments, orders }: CoursesProps) {
  const p = useProgress();
  const shown = courses.filter(
    (c) => enrollments.includes(c.slug) || orders.some((o) => o.courseSlug === c.slug) || courseStats(c, p, false).touched,
  );
  if (shown.length === 0) return <EmptyCourses />;
  return (
    <div className="space-y-4">
      {shown.map((c) => (
        <CourseProgressCard key={c.slug} course={c} enrolled={enrollments.includes(c.slug)} order={orders.find((o) => o.courseSlug === c.slug)} />
      ))}
    </div>
  );
}

interface Notification {
  id: number;
  titleEn: string;
  titleMn: string;
  body: string | null;
  link: string | null;
  readAt: string | null;
  createdAt: string;
}

function Notifications() {
  const { locale, d } = useLocale();
  const fmt = useFormatDate();
  const [items, setItems] = useState<Notification[] | null>(null);
  useEffect(() => {
    let alive = true;
    api<Notification[]>("/api/learn/notifications")
      .then((rows) => {
        if (!alive) return;
        setItems(rows);
        if (rows.some((r) => !r.readAt)) void api("/api/learn/notifications/read", { method: "POST" }).then(() => refreshSession());
      })
      .catch(() => alive && setItems([]));
    return () => {
      alive = false;
    };
  }, []);
  if (!items || items.length === 0) return null;
  return (
    <section className="mb-10 rounded-2xl border border-line bg-card p-5">
      <h2 className="flex items-center gap-2 font-semibold text-ink">
        <Bell className="size-4 text-accent" aria-hidden /> {d.student.notifications}
      </h2>
      <ul className="mt-3 divide-y divide-line">
        {items.slice(0, 5).map((n) => (
          <li key={n.id} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-3 text-sm">
            {!n.readAt && <span className="size-2 rounded-full bg-ochre" aria-hidden />}
            {n.link ? (
              <Link href={href(locale, n.link)} className="flex-1 font-medium text-ink hover:underline">
                {locale === "mn" ? n.titleMn : n.titleEn}
              </Link>
            ) : (
              <span className="flex-1 font-medium text-ink">{locale === "mn" ? n.titleMn : n.titleEn}</span>
            )}
            <span className="text-xs text-ink-3">{fmt(n.createdAt)}</span>
            {n.body && <p className="w-full text-ink-2">{n.body}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function DashboardView({ name, ...props }: CoursesProps & { name: string }) {
  const { locale, d } = useLocale();
  const p = useProgress();
  const fmt = useFormatDate();
  const quizzes = Object.values(p.quizzes);
  const average = quizzes.length ? Math.round((quizzes.reduce((sum, q) => sum + q.best / q.total, 0) / quizzes.length) * 100) : null;
  const pending = props.orders.filter((o) => o.status !== "paid");

  return (
    <>
      <Heading title={`${d.student.welcome}, ${name.split(" ")[0]}`} />
      <Notifications />
      {pending.length > 0 && (
        <ul className="mb-8 space-y-2">
          {pending.map((o) => (
            <li key={o.reference}>
              <Link href={href(locale, `/orders/${o.reference}`)} className="flex items-center gap-3 rounded-xl border border-ochre/30 bg-ochre-soft/50 px-4 py-3 text-sm text-ink hover:border-ochre/60">
                <Receipt className="size-4 text-ochre" aria-hidden />
                <span className="flex-1">
                  <strong className="font-semibold">{o.reference}</strong> · {d.orders.statuses[o.status as keyof typeof d.orders.statuses] ?? o.status}
                </span>
                <span className="font-semibold text-accent">{d.student.viewOrder} →</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <dl className="grid gap-4 sm:grid-cols-3">
        <Stat label={d.student.completedLessons} value={String(Object.keys(p.completed).length)} />
        <Stat label={d.student.quizzesTaken} value={String(quizzes.length)} />
        <Stat label={d.student.averageScore} value={average === null ? "—" : `${average}%`} />
      </dl>
      <h2 className="display mt-12 mb-5 text-2xl text-ink">{d.student.enrolledCourses}</h2>
      <YourCourses {...props} />
      {p.history[0] && (
        <p className="mt-8 text-sm text-ink-3">
          {d.student.lastActivity}: {fmt(p.history[0].at)}
        </p>
      )}
    </>
  );
}

export function MyLearningView(props: CoursesProps) {
  const { d } = useLocale();
  return (
    <>
      <Heading title={d.student.myLearning} />
      <YourCourses {...props} />
    </>
  );
}

export function ProgressView({ courses }: { courses: CourseOutline[] }) {
  const { locale, d } = useLocale();
  const p = useProgress();
  const fmt = useFormatDate();
  const lessonTitle = (course: string, lesson: string) => {
    const c = courses.find((x) => x.slug === course);
    const l = c && outlineLessons(c).find((x) => x.lesson.slug === lesson);
    return l ? t(l.lesson.title, locale) : lesson;
  };
  return (
    <>
      <Heading title={d.student.progress} />
      <div className="space-y-6">
        {courses.map((course) => (
          <section key={course.slug} className="rounded-2xl border border-line bg-card p-6">
            <h2 className="font-semibold text-ink">{t(course.title, locale)}</h2>
            <ul className="mt-5 space-y-4">
              {course.modules.map((module) => {
                const done = module.lessons.filter((l) => p.completed[lessonKey(course.slug, l.slug)]).length;
                return (
                  <li key={module.slug} className="grid grid-cols-[2rem_1fr_4rem] items-center gap-3 text-sm">
                    <span className="font-display text-ochre tabular-nums">{String(module.number).padStart(2, "0")}</span>
                    <span>
                      <span className="block text-ink">{t(module.title, locale)}</span>
                      <span className="mt-1.5 block">
                        <Bar value={done} max={module.lessons.length} label={t(module.title, locale)} />
                      </span>
                    </span>
                    <span className="text-right text-ink-3 tabular-nums">
                      {done}/{module.lessons.length}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}

        <section className="rounded-2xl border border-line bg-card p-6">
          <h2 className="font-semibold text-ink">{d.student.history}</h2>
          {p.history.length === 0 ? (
            <p className="mt-3 text-sm text-ink-3">{d.student.noHistory}</p>
          ) : (
            <ul className="mt-4 divide-y divide-line">
              {p.history.slice(0, 30).map((h, i) => (
                <li key={`${h.at}-${i}`} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3 text-sm">
                  <span className={cn("chip", h.type === "lesson" ? "bg-good-soft text-good" : "bg-accent-soft text-accent")}>
                    {h.type === "lesson" ? d.student.completedLesson : `${d.student.tookQuiz} ${h.score}/${h.total}`}
                  </span>
                  <span className="flex-1 text-ink">{lessonTitle(h.course, h.lesson)}</span>
                  <span className="text-xs text-ink-3">{fmt(h.at)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}

const ACHIEVEMENTS: { id: string; title: { en: string; mn: string }; body: { en: string; mn: string }; earned: (p: ProgressState) => boolean }[] = [
  {
    id: "first-lesson",
    title: { en: "First step", mn: "Анхны алхам" },
    body: { en: "Complete your first lesson.", mn: "Анхны хичээлээ дуусгах." },
    earned: (p) => Object.keys(p.completed).length >= 1,
  },
  {
    id: "module-one",
    title: { en: "Welcome to Mongolia", mn: "Монголд тавтай морил" },
    body: { en: "Complete Module 1.", mn: "1-р бүлгийг дуусгах." },
    earned: (p) => ["welcome-to-mongolia", "how-mongolian-is-written"].every((l) => p.completed[lessonKey("mongolian-for-beginners-a1", l)]),
  },
  {
    id: "alphabet",
    title: { en: "Alphabet explorer", mn: "Цагаан толгойч" },
    body: { en: "Complete both alphabet lessons.", mn: "Цагаан толгойн хоёр хичээлийг дуусгах." },
    earned: (p) => ["the-cyrillic-alphabet", "vowels-and-vowel-harmony"].every((l) => p.completed[lessonKey("mongolian-for-beginners-a1", l)]),
  },
  {
    id: "perfect-quiz",
    title: { en: "Perfect score", mn: "Төгс оноо" },
    body: { en: "Answer every question in a quiz correctly.", mn: "Сорилын бүх асуултад зөв хариулах." },
    earned: (p) => Object.values(p.quizzes).some((q) => q.best === q.total),
  },
  {
    id: "five-lessons",
    title: { en: "Steady learner", mn: "Тууштай суралцагч" },
    body: { en: "Complete five lessons.", mn: "Таван хичээл дуусгах." },
    earned: (p) => Object.keys(p.completed).length >= 5,
  },
];

export function AchievementsView() {
  const { locale, d } = useLocale();
  const p = useProgress();
  return (
    <>
      <Heading title={d.student.achievements} />
      <ul className="grid gap-4 sm:grid-cols-2">
        {ACHIEVEMENTS.map((a) => {
          const earned = a.earned(p);
          return (
            <li key={a.id} className={cn("flex gap-4 rounded-2xl border p-5", earned ? "border-ochre/30 bg-ochre-soft/60" : "border-line bg-card")}>
              <span className={cn("inline-flex size-11 shrink-0 items-center justify-center rounded-full", earned ? "bg-ochre text-paper" : "bg-paper-2 text-ink-3")}>
                {earned ? <Trophy className="size-5" aria-hidden /> : <Lock className="size-4" aria-hidden />}
              </span>
              <span>
                <span className="block font-semibold text-ink">{a.title[locale]}</span>
                <span className="mt-0.5 block text-sm text-ink-2">{a.body[locale]}</span>
                <span className={cn("mt-2 inline-flex items-center gap-1 text-xs font-semibold", earned ? "text-ochre" : "text-ink-3")}>
                  {earned ? <CheckCircle2 className="size-3.5" aria-hidden /> : <Award className="size-3.5" aria-hidden />}
                  {earned ? d.student.earned : d.student.locked}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export function ProfileView({ name, email, createdAt }: { name: string; email: string; createdAt: string }) {
  const { d } = useLocale();
  const router = useRouter();
  const fmt = useFormatDate();
  const [nameMsg, setNameMsg] = useState<string | null>(null);
  const [pwMsg, setPwMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function saveName(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = String(new FormData(e.currentTarget).get("name") ?? "");
    try {
      await api("/api/learn/me", { method: "PATCH", json: { name: value } });
      setNameMsg(d.student.saved);
      void refreshSession();
      router.refresh();
    } catch (err) {
      setNameMsg(err instanceof ApiError ? err.message : String(err));
    }
  }

  async function changePassword(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      await api("/api/learn/me/password", { method: "POST", json: { currentPassword: data.get("current"), newPassword: data.get("new") } });
      form.reset();
      setPwMsg({ ok: true, text: d.student.passwordChanged });
    } catch (err) {
      setPwMsg({ ok: false, text: err instanceof ApiError ? err.message : String(err) });
    }
  }

  return (
    <>
      <Heading title={d.student.profile} />
      <div className="max-w-xl space-y-6">
        <section className="rounded-2xl border border-line bg-card p-6">
          <form onSubmit={saveName}>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ink">{d.student.name}</span>
              <input className="field" name="name" defaultValue={name} required maxLength={120} />
            </label>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-sm font-medium text-ink">{d.student.email}</span>
              <input className="field" value={email} readOnly disabled />
            </label>
            <p className="mt-3 text-xs text-ink-3">
              {d.student.memberSince}: {fmt(createdAt)}
            </p>
            <div className="mt-4 flex items-center gap-3">
              <button type="submit" className="btn btn-primary min-h-10 px-5 text-sm">
                {d.student.save}
              </button>
              {nameMsg && <span role="status" className="text-sm text-ink-2">{nameMsg}</span>}
            </div>
          </form>
        </section>
        <section className="rounded-2xl border border-line bg-card p-6">
          <h2 className="font-semibold text-ink">{d.student.languagePref}</h2>
          <p className="mt-1 text-sm text-ink-2">{d.student.languagePrefBody}</p>
          <div className="mt-4">
            <LanguageSwitcher />
          </div>
        </section>
        <section className="rounded-2xl border border-line bg-card p-6">
          <h2 className="font-semibold text-ink">{d.student.passwordTitle}</h2>
          <form onSubmit={changePassword} className="mt-4 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ink">{d.student.currentPassword}</span>
              <input className="field" type="password" name="current" autoComplete="current-password" required />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ink">{d.student.newPassword}</span>
              <input className="field" type="password" name="new" autoComplete="new-password" required minLength={10} maxLength={200} />
              <span className="mt-1.5 block text-xs text-ink-3">{d.auth.passwordHint}</span>
            </label>
            <button type="submit" className="btn btn-secondary min-h-10 px-5 text-sm">
              {d.student.passwordTitle}
            </button>
            {pwMsg && (
              <p role="status" className={cn("text-sm", pwMsg.ok ? "text-good" : "text-bad")}>
                {pwMsg.text}
              </p>
            )}
          </form>
        </section>
        <button
          type="button"
          className="text-sm font-semibold text-bad hover:underline"
          onClick={() => {
            if (window.confirm(d.student.resetConfirm)) void clearProgress();
          }}
        >
          {d.student.reset}
        </button>
      </div>
    </>
  );
}
