"use client";

import { useSyncExternalStore } from "react";
import { api } from "./api";
import { getSession, subscribeSession } from "./session";

/**
 * Lesson completions and quiz results.
 *
 * Signed in: saved to the student's account (learn_progress table), so it follows them across devices.
 * Signed out: kept in this browser only (localStorage) and labelled as such; it is copied into the
 * account the first time they sign in, then cleared from the browser.
 */

export interface QuizResult {
  score: number;
  total: number;
  best: number;
  at: string;
}

export interface HistoryEntry {
  type: "lesson" | "quiz";
  course: string;
  lesson: string;
  at: string;
  score?: number;
  total?: number;
}

export interface ProgressState {
  completed: Record<string, string>;
  quizzes: Record<string, QuizResult>;
  history: HistoryEntry[];
  /** Where it lives: "account" (server) or "browser" (localStorage preview). */
  source: "account" | "browser";
}

interface ServerRow {
  courseSlug: string;
  lessonSlug: string;
  completedAt: string | null;
  quizScore: number | null;
  quizTotal: number | null;
}

const KEY = "steppeum-learn-progress-v1";
const EVENT = "steppeum-learn-progress";
const EMPTY: ProgressState = { completed: {}, quizzes: {}, history: [], source: "browser" };
const ACCOUNT_EMPTY: ProgressState = { ...EMPTY, source: "account" };

export const lessonKey = (course: string, lesson: string) => `${course}/${lesson}`;

// --- Browser storage ---------------------------------------------------------------------------

let cachedRaw: string | null = null;
let cachedLocal: ProgressState = EMPTY;

function readLocal(): ProgressState {
  const raw = typeof window === "undefined" ? null : window.localStorage.getItem(KEY);
  if (raw === cachedRaw) return cachedLocal;
  cachedRaw = raw;
  try {
    const parsed = raw ? (JSON.parse(raw) as Partial<ProgressState>) : {};
    cachedLocal = { completed: parsed.completed ?? {}, quizzes: parsed.quizzes ?? {}, history: parsed.history ?? [], source: "browser" };
  } catch {
    cachedLocal = EMPTY;
  }
  return cachedLocal;
}

function writeLocal(next: ProgressState) {
  window.localStorage.setItem(KEY, JSON.stringify({ completed: next.completed, quizzes: next.quizzes, history: next.history }));
  window.dispatchEvent(new Event(EVENT));
}

// --- Account storage ---------------------------------------------------------------------------

let account: ProgressState | null = null;
let accountFor: number | null = null;

function fromRows(rows: ServerRow[]): ProgressState {
  const state: ProgressState = { completed: {}, quizzes: {}, history: [], source: "account" };
  for (const r of rows) {
    const key = lessonKey(r.courseSlug, r.lessonSlug);
    if (r.completedAt) {
      state.completed[key] = r.completedAt;
      state.history.push({ type: "lesson", course: r.courseSlug, lesson: r.lessonSlug, at: r.completedAt });
    }
    if (r.quizScore !== null && r.quizTotal !== null) {
      const at = r.completedAt ?? new Date(0).toISOString();
      state.quizzes[key] = { score: r.quizScore, total: r.quizTotal, best: r.quizScore, at };
    }
  }
  state.history.sort((a, b) => b.at.localeCompare(a.at));
  return state;
}

function emit() {
  window.dispatchEvent(new Event(EVENT));
}

async function loadAccount(studentId: number) {
  accountFor = studentId;
  // First sign-in on this browser: move the browser-only preview progress into the account.
  const local = readLocal();
  const pending = Object.keys(local.completed).length + Object.keys(local.quizzes).length;
  if (pending) {
    const keys = new Set([...Object.keys(local.completed), ...Object.keys(local.quizzes)]);
    for (const key of keys) {
      const [courseSlug, lessonSlug] = key.split("/");
      const quiz = local.quizzes[key];
      try {
        await api("/api/learn/progress", {
          method: "PUT",
          json: { courseSlug, lessonSlug, completed: local.completed[key] ? true : undefined, quizScore: quiz?.best, quizTotal: quiz?.total },
        });
      } catch {
        /* keep going; the rest still saves */
      }
    }
    window.localStorage.removeItem(KEY);
  }
  try {
    account = fromRows(await api<ServerRow[]>("/api/learn/progress"));
  } catch {
    account = ACCOUNT_EMPTY;
  }
  emit();
}

function syncWithSession() {
  const s = getSession();
  if (s.status === "in") {
    if (accountFor !== s.me.student.id) void loadAccount(s.me.student.id);
  } else if (s.status === "anon" && accountFor !== null) {
    account = null;
    accountFor = null;
    emit();
  }
}

function read(): ProgressState {
  if (getSession().status === "in") return account ?? ACCOUNT_EMPTY;
  return readLocal();
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  const unsubscribe = subscribeSession(() => {
    syncWithSession();
    callback();
  });
  syncWithSession();
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
    unsubscribe();
  };
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

function save(course: string, lesson: string, body: { completed?: boolean; quizScore?: number; quizTotal?: number }) {
  void api("/api/learn/progress", { method: "PUT", json: { courseSlug: course, lessonSlug: lesson, ...body } }).catch(() => {
    // Saving failed: reload what the server has so the screen doesn't claim something unsaved.
    const s = getSession();
    if (s.status === "in") void loadAccount(s.me.student.id);
  });
}

export function markComplete(course: string, lesson: string) {
  const key = lessonKey(course, lesson);
  const at = new Date().toISOString();
  if (getSession().status === "in" && account) {
    if (account.completed[key]) return;
    account = {
      ...account,
      completed: { ...account.completed, [key]: at },
      history: [{ type: "lesson" as const, course, lesson, at }, ...account.history],
    };
    emit();
    save(course, lesson, { completed: true });
    return;
  }
  const state = readLocal();
  if (state.completed[key]) return;
  writeLocal({
    ...state,
    completed: { ...state.completed, [key]: at },
    history: [{ type: "lesson" as const, course, lesson, at }, ...state.history].slice(0, 200),
  });
}

export function markIncomplete(course: string, lesson: string) {
  const key = lessonKey(course, lesson);
  if (getSession().status === "in" && account) {
    const completed = { ...account.completed };
    delete completed[key];
    account = { ...account, completed, history: account.history.filter((h) => !(h.type === "lesson" && lessonKey(h.course, h.lesson) === key)) };
    emit();
    save(course, lesson, { completed: false });
    return;
  }
  const state = readLocal();
  const completed = { ...state.completed };
  delete completed[key];
  writeLocal({ ...state, completed });
}

export function recordQuiz(course: string, lesson: string, score: number, total: number) {
  const key = lessonKey(course, lesson);
  const at = new Date().toISOString();
  const source = getSession().status === "in" && account ? account : readLocal();
  const prev = source.quizzes[key];
  const best = prev && prev.total === total ? Math.max(score, prev.best) : score;
  const next: ProgressState = {
    ...source,
    quizzes: { ...source.quizzes, [key]: { score, total, best, at } },
    history: [{ type: "quiz" as const, course, lesson, at, score, total }, ...source.history].slice(0, 200),
  };
  if (source.source === "account") {
    account = next;
    emit();
    save(course, lesson, { quizScore: score, quizTotal: total });
  } else {
    writeLocal(next);
  }
}

export async function clearProgress() {
  if (getSession().status === "in") {
    await api("/api/learn/progress", { method: "DELETE" });
    account = ACCOUNT_EMPTY;
    emit();
    return;
  }
  window.localStorage.removeItem(KEY);
  emit();
}
