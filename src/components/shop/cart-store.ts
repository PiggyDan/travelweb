"use client";

import { useSyncExternalStore } from "react";
import type { StoreKey } from "@/lib/shop";

/**
 * The cart lives in this browser (localStorage), shared by both stores. Prices here are only for
 * display: the server re-prices every line when the order is placed.
 */
export interface CartLine {
  variantId: number;
  productId: number;
  store: StoreKey;
  slug: string;
  title: string;
  variantLabel: string;
  priceUsd: string;
  imageId: number | null;
  quantity: number;
}

const KEY = "steppeum-cart-v1";
const listeners = new Set<() => void>();
let cache: CartLine[] | null = null;
const EMPTY: CartLine[] = [];

function read(): CartLine[] {
  if (cache) return cache;
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(parsed) ? (parsed as CartLine[]).filter((l) => l && typeof l.variantId === "number") : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(lines: CartLine[]) {
  cache = lines;
  localStorage.setItem(KEY, JSON.stringify(lines));
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useCart() {
  const lines = useSyncExternalStore(subscribe, read, () => EMPTY);
  return {
    lines,
    count: lines.reduce((n, l) => n + l.quantity, 0),
    subtotal: lines.reduce((sum, l) => sum + Number(l.priceUsd) * l.quantity, 0),
    add(line: Omit<CartLine, "quantity">, quantity = 1) {
      const current = read();
      const existing = current.find((l) => l.variantId === line.variantId);
      write(existing
        ? current.map((l) => (l.variantId === line.variantId ? { ...l, ...line, quantity: Math.min(20, l.quantity + quantity) } : l))
        : [...current, { ...line, quantity: Math.min(20, quantity) }]);
    },
    setQuantity(variantId: number, quantity: number) {
      write(read().map((l) => (l.variantId === variantId ? { ...l, quantity: Math.max(1, Math.min(20, quantity)) } : l)));
    },
    remove(variantId: number) {
      write(read().filter((l) => l.variantId !== variantId));
    },
    clear() {
      write([]);
    },
  };
}
