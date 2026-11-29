"use client";

import { Award, BarChart3, BookOpen, LayoutDashboard, LogOut, Receipt, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { href } from "@/lib/i18n";
import { setSignedOut } from "@/lib/session";
import { cn } from "@/lib/utils";
import { useLocale } from "./locale-provider";

export function StudentShell({ name, children }: { name: string; children: React.ReactNode }) {
  const { locale, d } = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const tabs = [
    { path: "/dashboard", label: d.student.dashboard, icon: LayoutDashboard },
    { path: "/my-learning", label: d.student.myLearning, icon: BookOpen },
    { path: "/progress", label: d.student.progress, icon: BarChart3 },
    { path: "/achievements", label: d.student.achievements, icon: Award },
    { path: "/orders", label: d.student.orders, icon: Receipt },
    { path: "/profile", label: d.student.profile, icon: UserRound },
  ];

  async function signOut() {
    await api("/api/learn/logout", { method: "POST" }).catch(() => undefined);
    setSignedOut();
    router.push(href(locale));
    router.refresh();
  }

  return (
    <div className="container-page py-10 md:py-14">
      <div className="grid gap-10 lg:grid-cols-[13rem_1fr]">
        <div className="min-w-0">
          <p className="mb-4 hidden truncate px-3.5 text-sm text-ink-3 lg:block">{name}</p>
          <nav aria-label={d.student.dashboard} className="-mx-1 flex gap-1 overflow-x-auto pb-1 lg:mx-0 lg:flex-col lg:overflow-visible">
            {tabs.map(({ path, label, icon: Icon }) => {
              const target = href(locale, path);
              const active = pathname === target || pathname.startsWith(`${target}/`);
              return (
                <Link
                  key={path}
                  href={target}
                  aria-current={active ? "page" : undefined}
                  className={cn("flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium", active ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2 hover:text-ink")}
                >
                  <Icon className="size-4" aria-hidden /> {label}
                </Link>
              );
            })}
            <button type="button" onClick={signOut} className="flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink-3 hover:bg-paper-2 hover:text-ink lg:mt-4">
              <LogOut className="size-4" aria-hidden /> {d.student.signOut}
            </button>
          </nav>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
