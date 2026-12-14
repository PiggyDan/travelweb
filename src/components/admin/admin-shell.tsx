"use client";

/**
 * STEPPEUM Business Hub shell: sidebar, top navigation, command bar, notification centre.
 * Navigation only shows what the signed-in person may use; the backend enforces it regardless.
 */

import {
  Activity,
  Route,
  BarChart3,
  Bell,
  Boxes,
  Briefcase,
  CheckSquare,
  ChevronsLeft,
  ChevronsRight,
  ExternalLink,
  Handshake,
  Headphones,
  KanbanSquare,
  LayoutDashboard,
  LogOut,
  Menu,
  MessagesSquare,
  Package,
  Truck,
  Store,
  ShoppingCart,
  Palette,
  Tag,
  Search,
  Settings,
  ShieldOff,
  GraduationCap,
  Trophy,
  Gavel,
  ShoppingBag,
  Sparkles,
  UserRound,
  Users,
  X,
  type LucideIcon,
  Map as MapIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ToastProvider, UserAvatar, relative } from "@/components/hub/ui";
import { api, ApiError } from "@/lib/api";
import { usePoll } from "@/lib/use-poll";
import { cn } from "@/lib/utils";
import type { AdminSummary, AdminUser } from "@/types/chat";
import type { Badges, Me, Notification, Person } from "@/types/hub";

// --- Context -------------------------------------------------------------------------------------

interface HubContextValue {
  me: Me;
  can: (permission: string) => boolean;
  badges: Badges;
  people: Person[];
  refresh: () => void;
  refreshMe: () => void;
}

const HubContext = createContext<HubContextValue | null>(null);

export function useHub(): HubContextValue {
  const value = useContext(HubContext);
  if (!value) throw new Error("useHub must be used inside <AdminShell>");
  return value;
}

/** Compatibility for the original admin pages (trip plans, partners, booking queue). */
export function useAdmin(): { admin: AdminUser; summary: AdminSummary; refreshSummary: () => void } {
  const { me, badges, refresh } = useHub();
  return {
    admin: { id: me.id, email: me.email, name: me.name },
    summary: {
      newTripPlans: badges.tripPlans,
      unreadConversations: badges.support,
      newBookingRequests: badges.orders,
      newPartnerApplications: badges.partners,
    },
    refreshSummary: refresh,
  };
}

/** Any 401 from the API means the session ended: go back to sign-in. */
export function useSignOutOnExpiry() {
  const router = useRouter();
  return useCallback(
    (error: unknown) => {
      if (error instanceof ApiError && error.status === 401) router.replace("/admin/login");
    },
    [router],
  );
}

// --- Navigation ----------------------------------------------------------------------------------

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  permission?: string;
  badge?: keyof Badges;
}

interface NavGroup {
  label: string;
  href?: string;
  permission?: string;
  items: NavItem[];
}

const NAV: NavGroup[] = [
  { label: "", items: [{ href: "/admin", label: "Overview", icon: LayoutDashboard }] },
  {
    label: "CRM",
    href: "/admin/crm",
    permission: "crm.view",
    items: [
      { href: "/admin/crm/leads", label: "Leads", icon: Briefcase, permission: "leads.view" },
      { href: "/admin/crm/customers", label: "Customers", icon: Users, permission: "customers.view" },
      { href: "/admin/crm/pipeline", label: "Pipeline", icon: KanbanSquare, permission: "leads.view" },
    ],
  },
  {
    label: "Shop",
    items: [
      { href: "/admin/orders", label: "Orders", icon: ShoppingBag, permission: "orders.view", badge: "orders" },
      { href: "/admin/orders?kind=art", label: "Art requests", icon: Palette, permission: "orders.view" },
      { href: "/admin/products", label: "Products", icon: Package, permission: "products.view" },
      { href: "/admin/prices", label: "Prices", icon: Tag, permission: "products.view" },
      { href: "/admin/catalog", label: "Tour catalogue", icon: MapIcon, permission: "products.view" },
      { href: "/admin/journeys", label: "Custom journeys", icon: Route, permission: "journeys.view" },
      { href: "/admin/inventory", label: "Inventory", icon: Boxes, permission: "inventory.view" },
    ],
  },
  {
    label: "Store",
    items: [
      { href: "/admin/store/orders", label: "Store orders", icon: ShoppingCart, permission: "orders.view" },
      { href: "/admin/store/products", label: "Store products", icon: Store, permission: "products.view" },
      { href: "/admin/store/shipping", label: "Shipping", icon: Truck, permission: "products.view" },
    ],
  },
  {
    label: "Work",
    items: [
      { href: "/admin/tasks", label: "Tasks", icon: CheckSquare, permission: "tasks.view", badge: "tasks" },
      { href: "/admin/chat", label: "Team Chat", icon: MessagesSquare, permission: "chats.view", badge: "chat" },
      { href: "/admin/support", label: "Customer Support", icon: Headphones, permission: "support.view", badge: "support" },
      { href: "/admin/ai", label: "AI Assistant", icon: Sparkles, permission: "ai.use" },
    ],
  },
  {
    label: "Education",
    items: [
      { href: "/admin/education", label: "Course payments", icon: GraduationCap, permission: "education.view" },
      { href: "/admin/learn-and-win", label: "Learn & Win", icon: Trophy, permission: "campaign.view" },
      { href: "/admin/judging", label: "Judging", icon: Gavel, permission: "campaign.judge" },
    ],
  },
  {
    label: "Company",
    items: [
      { href: "/admin/employees", label: "Employees", icon: UserRound, permission: "employees.view" },
      { href: "/admin/partners", label: "Partners", icon: Handshake, permission: "crm.view", badge: "partners" },
      { href: "/admin/reports", label: "Reports", icon: BarChart3, permission: "reports.view" },
      { href: "/admin/activity", label: "Activity Log", icon: Activity },
      { href: "/admin/settings", label: "Settings", icon: Settings },
    ],
  },
];

function visibleNav(can: (p: string) => boolean): NavGroup[] {
  return NAV.map((group) => ({ ...group, items: group.items.filter((item) => !item.permission || can(item.permission)) })).filter((group) => group.items.length > 0);
}

/** Which permission a page needs (longest matching prefix wins). The API enforces the same rules. */
const ROUTE_PERMISSIONS: [string, string][] = [
  ...NAV.flatMap((g) => g.items.filter((i) => i.permission).map((i) => [i.href, i.permission!] as [string, string])),
  ["/admin/crm", "crm.view"],
  ["/admin/trip-plans", "orders.view"],
  ["/admin/trips", "orders.view"],
];

function requiredPermission(pathname: string): string | null {
  const match = ROUTE_PERMISSIONS.filter(([href]) => pathname === href || pathname.startsWith(`${href}/`)).sort((a, b) => b[0].length - a[0].length)[0];
  return match ? match[1] : null;
}

function isActive(pathname: string, href: string): boolean {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const EMPTY_BADGES: Badges = { orders: 0, tripPlans: 0, support: 0, chat: 0, tasks: 0, notifications: 0, partners: 0 };

// --- Shell ---------------------------------------------------------------------------------------

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const onExpired = useSignOutOnExpiry();
  const [me, setMe] = useState<Me | null>(null);
  const [badges, setBadges] = useState<Badges>(EMPTY_BADGES);
  const [people, setPeople] = useState<Person[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  // The shell renders only after /me loads in the browser, so reading localStorage here is safe.
  const [collapsed, setCollapsed] = useState(() => typeof window !== "undefined" && window.localStorage.getItem("hub:collapsed") === "1");
  const [mobileOpen, setMobileOpen] = useState(false);
  // Close the mobile menu after navigating (adjusting state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
  }
  const [commandOpen, setCommandOpen] = useState(false);

  const refreshMe = useCallback(() => {
    api<Me>("/admin/me").then(setMe, (error) => {
      onExpired(error);
      if (error instanceof ApiError && error.status !== 401) setLoadError(error.message);
    });
  }, [onExpired]);
  const refresh = useCallback(() => {
    api<Badges>("/admin/badges").then(setBadges, onExpired);
  }, [onExpired]);

  useEffect(() => {
    refreshMe();
    refresh();
    api<Person[]>("/admin/people").then(setPeople, () => {});
    // Weak devices get solid surfaces instead of live blur.
    const nav = navigator as Navigator & { deviceMemory?: number };
    if ((nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4) document.body.dataset.lite = "true";
  }, [refreshMe, refresh]);

  usePoll(refresh, 20000, { enabled: me !== null });
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const permissions = useMemo(() => new Set(me?.permissions ?? []), [me]);
  const can = useCallback((permission: string) => permissions.has(permission), [permissions]);

  function toggleCollapsed() {
    setCollapsed((value) => {
      window.localStorage.setItem("hub:collapsed", value ? "0" : "1");
      return !value;
    });
  }

  async function signOut() {
    await api("/admin/logout", { method: "POST" }).catch(() => {});
    router.replace("/admin/login");
  }

  if (!me) {
    return (
      <div className="flex min-h-svh items-center justify-center">
        {loadError ? <p className="text-sm text-red-200">{loadError}</p> : <BrandMark pulse />}
      </div>
    );
  }

  const groups = visibleNav(can);
  const needed = requiredPermission(pathname);
  const value: HubContextValue = { me, can, badges, people, refresh, refreshMe };

  return (
    <HubContext.Provider value={value}>
      <ToastProvider>
        <div className="flex min-h-svh">
          {/* Desktop sidebar */}
          <aside className={cn("sticky top-0 hidden h-svh shrink-0 p-3 transition-[width] duration-300 lg:block", collapsed ? "w-[5.25rem]" : "w-[16.5rem]")}>
            <Sidebar groups={groups} pathname={pathname} badges={badges} collapsed={collapsed} me={me} onToggle={toggleCollapsed} onSignOut={signOut} />
          </aside>

          {/* Mobile sidebar */}
          {mobileOpen && (
            <div className="fixed inset-0 z-[70] lg:hidden">
              <div aria-hidden className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
              <div role="dialog" aria-modal="true" aria-label="Navigation" className="absolute inset-y-0 left-0 w-[min(18rem,86vw)] p-3">
                <Sidebar groups={groups} pathname={pathname} badges={badges} collapsed={false} me={me} onSignOut={signOut} onClose={() => setMobileOpen(false)} />
              </div>
            </div>
          )}

          <div className="flex min-w-0 flex-1 flex-col">
            <TopBar onMenu={() => setMobileOpen(true)} onSearch={() => setCommandOpen(true)} badges={badges} onRead={refresh} />
            <main className="min-w-0 flex-1 px-4 pt-2 pb-10 sm:px-6 lg:px-8">{needed && !can(needed) ? <NoAccess permission={needed} /> : children}</main>
          </div>
        </div>
        {commandOpen && <CommandBar groups={groups} onClose={() => setCommandOpen(false)} can={can} />}
      </ToastProvider>
    </HubContext.Provider>
  );
}

function NoAccess({ permission }: { permission: string }) {
  return (
    <div className="glass mx-auto mt-10 max-w-lg p-8 text-center">
      <span className="mx-auto mb-4 inline-flex size-14 items-center justify-center rounded-2xl border border-[var(--hub-border-strong)] bg-[radial-gradient(circle_at_30%_20%,rgba(251,191,36,0.25),transparent_70%)]">
        <ShieldOff aria-hidden className="size-6 text-amber-200" />
      </span>
      <h1 className="hub-title text-2xl text-white">You don&apos;t have access to this page</h1>
      <p className="mt-2 text-sm text-[var(--hub-text-2)]">
        It needs the <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">{permission}</code> permission. Ask an administrator if you need it for your work.
      </p>
      <Link href="/admin" className="mt-6 inline-flex text-sm text-[var(--hub-accent)] hover:underline">
        Back to overview
      </Link>
    </div>
  );
}

function BrandMark({ pulse = false, small = false }: { pulse?: boolean; small?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", pulse && "animate-pulse")}>
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny static brand asset */}
      <img src="/brand/steppeum-icon.png" alt="" width={small ? 34 : 44} height={small ? 18 : 23} className="object-contain" />
      {!small && (
        <span className="leading-none">
          <span className="block font-[family-name:var(--font-fraunces)] text-[0.95rem] tracking-[0.28em] text-[var(--hub-gold)]">STEPPEUM</span>
          <span className="mt-1 block text-[0.6rem] font-semibold tracking-[0.3em] text-[var(--hub-text-3)]">BUSINESS HUB</span>
        </span>
      )}
      <span className="sr-only">STEPPEUM Business Hub</span>
    </span>
  );
}

function Sidebar({ groups, pathname, badges, collapsed, me, onToggle, onSignOut, onClose }: {
  groups: NavGroup[];
  pathname: string;
  badges: Badges;
  collapsed: boolean;
  me: Me;
  onToggle?: () => void;
  onSignOut: () => void;
  onClose?: () => void;
}) {
  return (
    <div className="glass flex h-full flex-col overflow-hidden">
      <div className={cn("flex items-center gap-2 px-4 pt-5 pb-4", collapsed ? "justify-center px-2" : "justify-between")}>
        <Link href="/admin" aria-label="STEPPEUM Business Hub — overview">
          <BrandMark small={collapsed} />
        </Link>
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Close navigation" className="rounded-lg p-2 text-[var(--hub-text-2)] hover:bg-white/5">
            <X className="size-4" />
          </button>
        )}
      </div>

      <nav aria-label="Business Hub" className="hub-scroll flex-1 space-y-5 overflow-y-auto px-3 pb-4">
        {groups.map((group) => (
          <div key={group.label || "main"}>
            {group.label && !collapsed && (
              <p className="mb-1.5 px-3 text-[0.62rem] font-semibold tracking-[0.18em] text-[var(--hub-text-3)] uppercase">
                {group.href ? (
                  <Link href={group.href} className="hover:text-white">
                    {group.label}
                  </Link>
                ) : (
                  group.label
                )}
              </p>
            )}
            {group.label && collapsed && <div aria-hidden className="mx-auto mb-2 h-px w-6 bg-[var(--hub-border-strong)]" />}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = isActive(pathname, item.href);
                const count = item.badge ? badges[item.badge] : 0;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      title={collapsed ? item.label : undefined}
                      className={cn(
                        "group relative flex min-h-10 items-center gap-3 rounded-xl px-3 text-sm transition-colors",
                        collapsed && "justify-center px-0",
                        active
                          ? "bg-[linear-gradient(90deg,rgba(91,124,250,0.22),rgba(91,124,250,0.04))] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                          : "text-[var(--hub-text-2)] hover:bg-white/[0.05] hover:text-white",
                      )}
                    >
                      {active && <span aria-hidden className="absolute top-2 bottom-2 left-0 w-0.5 rounded-full bg-[var(--hub-accent)]" />}
                      <item.icon aria-hidden className={cn("size-[1.05rem] shrink-0", active ? "text-[var(--hub-accent)]" : "text-[var(--hub-text-3)] group-hover:text-[var(--hub-text-2)]")} />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                      {count > 0 && (
                        <span className={cn("rounded-full bg-[var(--hub-accent-strong)] px-1.5 text-[0.65rem] leading-[1.15rem] font-semibold text-white", collapsed ? "absolute top-1 right-2" : "ml-auto")}>
                          {count > 99 ? "99+" : count}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-[var(--hub-border)] p-3">
        <Link href="/admin/settings" className={cn("flex items-center gap-3 rounded-xl p-2 hover:bg-white/[0.05]", collapsed && "justify-center")}>
          <UserAvatar person={me} size={34} />
          {!collapsed && (
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-white">{me.name}</span>
              <span className="block truncate text-xs text-[var(--hub-text-3)]">{me.isOwner ? "Owner" : me.roleLabel}</span>
            </span>
          )}
        </Link>
        <div className={cn("mt-1 flex gap-1", collapsed ? "flex-col items-center" : "items-center")}>
          <a href="/en" target="_blank" rel="noreferrer" title="View website" className="flex min-h-9 flex-1 items-center justify-center gap-2 rounded-lg text-xs text-[var(--hub-text-3)] hover:bg-white/[0.05] hover:text-white">
            <ExternalLink aria-hidden className="size-3.5" />
            {!collapsed && "Website"}
          </a>
          <button type="button" onClick={onSignOut} title="Sign out" className="flex min-h-9 flex-1 items-center justify-center gap-2 rounded-lg text-xs text-[var(--hub-text-3)] hover:bg-white/[0.05] hover:text-white">
            <LogOut aria-hidden className="size-3.5" />
            {!collapsed && "Sign out"}
          </button>
          {onToggle && (
            <button type="button" onClick={onToggle} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} className="flex min-h-9 items-center justify-center rounded-lg px-2 text-[var(--hub-text-3)] hover:bg-white/[0.05] hover:text-white">
              {collapsed ? <ChevronsRight className="size-4" /> : <ChevronsLeft className="size-4" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function TopBar({ onMenu, onSearch, badges, onRead }: { onMenu: () => void; onSearch: () => void; badges: Badges; onRead: () => void }) {
  return (
    <div className="sticky top-0 z-40 px-4 pt-3 pb-2 sm:px-6 lg:px-8">
      <div className="glass flex h-14 items-center gap-2 px-2 sm:px-3">
        <button type="button" onClick={onMenu} aria-label="Open navigation" className="inline-flex size-10 items-center justify-center rounded-xl text-[var(--hub-text-2)] hover:bg-white/5 lg:hidden">
          <Menu className="size-5" />
        </button>
        <button
          type="button"
          onClick={onSearch}
          className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-xl border border-[var(--hub-border)] bg-black/20 px-3 text-left text-sm text-[var(--hub-text-3)] transition-colors hover:border-[var(--hub-border-strong)] sm:max-w-md"
        >
          <Search aria-hidden className="size-4 shrink-0" />
          <span className="truncate">Search or jump to…</span>
          <kbd className="ml-auto hidden rounded-md border border-[var(--hub-border-strong)] px-1.5 text-[0.65rem] text-[var(--hub-text-3)] sm:inline">Ctrl K</kbd>
        </button>
        <div className="ml-auto flex items-center gap-1">
          <NotificationCenter count={badges.notifications} onRead={onRead} />
        </div>
      </div>
    </div>
  );
}

function NotificationCenter({ count, onRead }: { count: number; onRead: () => void }) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<Notification[] | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const load = useCallback(() => {
    api<{ unread: number; items: Notification[] }>("/admin/notifications").then((r) => setItems(r.items), () => setItems([]));
  }, []);

  useEffect(() => {
    if (!open) return;
    load();
    const onDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, load]);

  async function markAll() {
    await api("/admin/notifications/read", { body: { ids: null } }).catch(() => {});
    load();
    onRead();
  }

  async function openItem(item: Notification) {
    if (!item.readAt) await api("/admin/notifications/read", { body: { ids: [item.id] } }).catch(() => {});
    onRead();
    setOpen(false);
    if (item.link) router.push(item.link);
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={count ? `Notifications, ${count} unread` : "Notifications"}
        className="relative inline-flex size-10 items-center justify-center rounded-xl text-[var(--hub-text-2)] hover:bg-white/5 hover:text-white"
      >
        <Bell className="size-5" />
        {count > 0 && <span className="absolute top-1.5 right-1.5 min-w-4 rounded-full bg-[var(--hub-accent-strong)] px-1 text-[0.6rem] leading-4 font-bold text-white">{count > 9 ? "9+" : count}</span>}
      </button>
      {open && (
        <div className="glass glass-strong absolute right-0 mt-2 w-[min(24rem,calc(100vw-2rem))] overflow-hidden">
          <div className="flex items-center justify-between border-b border-[var(--hub-border)] px-4 py-3">
            <p className="text-sm font-semibold text-white">Notifications</p>
            <div className="flex items-center gap-2 text-xs">
              <button type="button" onClick={markAll} className="text-[var(--hub-accent)] hover:underline">
                Mark all read
              </button>
              <Link href="/admin/settings#notifications" onClick={() => setOpen(false)} className="text-[var(--hub-text-3)] hover:text-white">
                Preferences
              </Link>
            </div>
          </div>
          <ul className="hub-scroll max-h-[26rem] overflow-y-auto">
            {items === null && <li className="p-4 text-sm text-[var(--hub-text-3)]">Loading…</li>}
            {items?.length === 0 && <li className="p-6 text-center text-sm text-[var(--hub-text-3)]">You&apos;re all caught up.</li>}
            {items?.map((item) => (
              <li key={item.id}>
                <button type="button" onClick={() => openItem(item)} className="flex w-full gap-3 border-b border-[var(--hub-border)] px-4 py-3 text-left last:border-b-0 hover:bg-white/[0.04]">
                  <span aria-hidden className={cn("mt-1.5 size-2 shrink-0 rounded-full", item.readAt ? "bg-transparent" : "bg-[var(--hub-accent)]")} />
                  <span className="min-w-0">
                    <span className={cn("block text-sm", item.readAt ? "text-[var(--hub-text-2)]" : "font-medium text-white")}>{item.title}</span>
                    {item.body && <span className="mt-0.5 block truncate text-xs text-[var(--hub-text-3)]">{item.body}</span>}
                    <span className="mt-0.5 block text-[0.68rem] text-[var(--hub-text-3)]">{relative(item.createdAt)}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function CommandBar({ groups, onClose, can }: { groups: NavGroup[]; onClose: () => void; can: (p: string) => boolean }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const router = useRouter();
  const q = query.trim().toLowerCase();
  const pages = groups.flatMap((g) => g.items.map((item) => ({ ...item, group: g.label })));
  const actions = [
    ...pages.filter((p) => !q || p.label.toLowerCase().includes(q) || p.group.toLowerCase().includes(q)).map((p) => ({ key: p.href, label: p.label, hint: p.group || "Page", icon: p.icon, href: p.href })),
    ...(q && can("customers.view") ? [{ key: "cust", label: `Search customers for “${query.trim()}”`, hint: "CRM", icon: Users, href: `/admin/crm/customers?q=${encodeURIComponent(query.trim())}` }] : []),
    ...(q && can("leads.view") ? [{ key: "lead", label: `Search leads for “${query.trim()}”`, hint: "CRM", icon: Briefcase, href: `/admin/crm/leads?q=${encodeURIComponent(query.trim())}` }] : []),
    ...(q && can("orders.view") ? [{ key: "ord", label: `Search orders for “${query.trim()}”`, hint: "Shop", icon: ShoppingBag, href: `/admin/orders?q=${encodeURIComponent(query.trim())}` }] : []),
  ];
  const go = (href: string) => {
    onClose();
    router.push(href);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[85] flex items-start justify-center px-4 pt-[12vh]">
      <div aria-hidden className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label="Search and jump" className="glass glass-strong relative w-full max-w-lg overflow-hidden">
        <div className="flex items-center gap-3 border-b border-[var(--hub-border)] px-4">
          <Search aria-hidden className="size-4 text-[var(--hub-text-3)]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setIndex((i) => Math.min(actions.length - 1, i + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setIndex((i) => Math.max(0, i - 1));
              } else if (e.key === "Enter" && actions[index]) {
                go(actions[index].href);
              }
            }}
            placeholder="Type a page, customer, lead or order…"
            aria-label="Search"
            className="h-14 flex-1 bg-transparent text-sm text-white placeholder:text-[var(--hub-text-3)] focus:outline-none"
          />
        </div>
        <ul className="hub-scroll max-h-80 overflow-y-auto p-2" role="listbox" aria-label="Results">
          {actions.length === 0 && <li className="p-4 text-sm text-[var(--hub-text-3)]">No matches.</li>}
          {actions.map((action, i) => (
            <li key={action.key} role="option" aria-selected={i === index}>
              <button
                type="button"
                onMouseEnter={() => setIndex(i)}
                onClick={() => go(action.href)}
                className={cn("flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm", i === index ? "bg-white/[0.08] text-white" : "text-[var(--hub-text-2)]")}
              >
                <action.icon aria-hidden className="size-4 text-[var(--hub-text-3)]" />
                <span className="flex-1 truncate">{action.label}</span>
                <span className="text-[0.68rem] text-[var(--hub-text-3)]">{action.hint}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
