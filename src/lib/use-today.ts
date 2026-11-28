"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Today's date (YYYY-MM-DD, visitor's clock) for `min` attributes. Empty
 * during server rendering, so statically built pages hydrate without a
 * mismatch.
 */
export function useToday(): string {
  return useSyncExternalStore(
    subscribe,
    () => new Date().toLocaleDateString("sv-SE"),
    () => "",
  );
}
