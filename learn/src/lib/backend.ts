import "server-only";
import { cookies, headers } from "next/headers";

/**
 * Server-side calls to the FastAPI backend, on behalf of the visitor: forwards only the student
 * session cookie. Used by server components to decide what to render (e.g. paid lesson content),
 * so access is enforced on the server, not by hiding things in the browser.
 */

const BACKEND = (process.env.BACKEND_URL ?? "http://127.0.0.1:8000").replace(/\/+$/, "");

export async function backendGet<T>(path: string): Promise<{ status: number; data: T | null }> {
  const jar = await cookies();
  const session = jar.get("sl_student")?.value;
  const h = await headers();
  const forwarded = h.get("x-forwarded-for");
  try {
    const res = await fetch(`${BACKEND}${path}`, {
      cache: "no-store",
      headers: {
        ...(session ? { cookie: `sl_student=${session}` } : {}),
        ...(forwarded ? { "x-forwarded-for": forwarded } : {}),
      },
    });
    if (!res.ok) return { status: res.status, data: null };
    return { status: res.status, data: (await res.json()) as T };
  } catch {
    return { status: 503, data: null };
  }
}

export interface ServerMe {
  student: { id: number; name: string; email: string; locale: "en" | "mn"; createdAt: string };
  enrollments: string[];
  unreadNotifications: number;
}

export async function getMe(): Promise<ServerMe | null> {
  const jar = await cookies();
  if (!jar.get("sl_student")) return null;
  return (await backendGet<ServerMe>("/api/learn/me")).data;
}

export interface BankAccount {
  currency: string;
  bankName: string | null;
  accountNumber: string | null;
  iban: string | null;
  accountHolder: string | null;
  swift: string | null;
}

export type OrderStatus = "pending_payment" | "payment_submitted" | "under_verification" | "paid" | "rejected" | "cancelled";

export interface OrderSummary {
  reference: string;
  courseSlug: string;
  courseTitle: string;
  amount: string;
  currency: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  submittedAt: string | null;
  decidedAt: string | null;
  rejectionReason: string | null;
}

export interface OrderDetail extends OrderSummary {
  bank: BankAccount | null;
  submissions: { id: number; transferReference: string; payerName: string | null; paidOn: string | null; note: string | null; hasReceipt: boolean; createdAt: string }[];
  events: { id: number; kind: string; fromStatus: string | null; toStatus: string | null; body: string | null; actorType: string; actorName: string | null; createdAt: string }[];
  canSubmit: boolean;
  canCancel: boolean;
}

/** Only `next` paths on this site, never another origin. */
export function safeNext(value: string | string[] | undefined): string | undefined {
  const v = Array.isArray(value) ? value[0] : value;
  return v && v.startsWith("/") && !v.startsWith("//") && !v.startsWith("/\\") ? v : undefined;
}
