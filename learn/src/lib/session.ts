"use client";

import { useSyncExternalStore } from "react";
import { api } from "./api";

export interface Me {
  student: { id: number; name: string; email: string; locale: "en" | "mn"; createdAt: string };
  enrollments: string[];
  unreadNotifications: number;
}

export type Session = { status: "loading"; me: null } | { status: "anon"; me: null } | { status: "in"; me: Me };

const LOADING: Session = { status: "loading", me: null };
let state: Session = LOADING;
let started = false;
const listeners = new Set<() => void>();

function set(next: Session) {
  state = next;
  listeners.forEach((l) => l());
}

export async function refreshSession(): Promise<Session> {
  started = true;
  try {
    const me = await api<Me>("/api/learn/me");
    set({ status: "in", me });
  } catch {
    set({ status: "anon", me: null });
  }
  return state;
}

export function setSignedIn(me: Me) {
  started = true;
  set({ status: "in", me });
}

export function setSignedOut() {
  started = true;
  set({ status: "anon", me: null });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!started) void refreshSession();
  return () => listeners.delete(listener);
}

export function subscribeSession(listener: () => void) {
  return subscribe(listener);
}

export function getSession() {
  return state;
}

/** The signed-in student, as the browser knows it. Server pages check the session themselves. */
export function useSession(): Session {
  return useSyncExternalStore(subscribe, () => state, () => LOADING);
}
