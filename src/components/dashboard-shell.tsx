"use client";

import { BadgeCheck, ChartColumn, CreditCard, House, LogOut, Menu, PackagePlus, PanelLeftClose, PanelLeftOpen, Receipt, ShoppingBasket, Sprout, UserRound, Users, Wheat, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { useSession } from "@/lib/auth-client";
import { dashboardPath, ROLE_LABELS } from "@/lib/navigation";
import type { Role } from "@/lib/types";
import { Logo } from "./logo";
import { PageFade } from "./page-fade";
import { Avatar } from "./photo";
import { useLogout } from "./use-logout";

type Item = { href: string; label: string; Icon: LucideIcon };

const MENUS: Record<Role, Item[]> = {
  user: [
    { href: "/dashboard/user", label: "Overview", Icon: ChartColumn },
    { href: "/dashboard/user/orders", label: "My Orders", Icon: ShoppingBasket },
    { href: "/dashboard/user/payments", label: "Payment History", Icon: CreditCard },
  ],
  operator: [
    { href: "/dashboard/operator", label: "Overview", Icon: ChartColumn },
    { href: "/dashboard/operator/add-batch", label: "Add a Batch", Icon: PackagePlus },
    { href: "/dashboard/operator/my-batches", label: "My Batches", Icon: Wheat },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", Icon: ChartColumn },
    { href: "/dashboard/admin/crops", label: "Manage Crops", Icon: Sprout },
    { href: "/dashboard/admin/users", label: "Manage Users", Icon: Users },
    { href: "/dashboard/admin/batches", label: "All Batches", Icon: Wheat },
    { href: "/dashboard/admin/transactions", label: "Transactions", Icon: Receipt },
  ],
};

export function DashboardShell({ children }: { children: ReactNode }) {
  const { data } = useSession();
  const pathname = usePathname();
  const logout = useLogout();
  const [isCollapsed, setCollapsed] = useState(false);
  const [openOn, setOpenOn] = useState<string | null>(null);
  if (!data) return null; // RoleGate renders this only for a logged-in account

  const role = data.user.role as Role;
  const isOpen = openOn === pathname;
  const isActive = (href: string) => (href === dashboardPath(role) ? pathname === href : pathname.startsWith(href));
  const items: Item[] = [...MENUS[role], { href: "/dashboard/profile", label: "Profile", Icon: UserRound }];
  const hidden = isCollapsed ? "lg:sr-only" : "";
  const row = `flex w-full items-center gap-3 rounded-field px-3 py-2.5 font-medium transition-colors hover:bg-white/10 ${isCollapsed ? "lg:justify-center" : ""}`;

  return (
    <div className="flex min-h-dvh w-full bg-base-200">
      {isOpen && <button type="button" aria-label="Close menu" className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setOpenOn(null)} />}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col bg-neutral p-3 text-neutral-content transition-[translate,width] lg:sticky lg:top-0 lg:z-auto lg:h-dvh lg:translate-x-0 ${isOpen ? "" : "max-lg:invisible max-lg:-translate-x-full"} ${isCollapsed ? "lg:w-[4.5rem]" : ""}`}
      >
        <div className={`mb-5 px-2 pt-2 ${isCollapsed ? "lg:w-[46px] lg:overflow-hidden" : ""}`}>
          <Logo tone="light" />
        </div>
        <nav aria-label="Dashboard" className="flex-1 overflow-y-auto">
          <ul className="space-y-1">
            {items.map(({ href, label, Icon }) => (
              <li key={href}>
                <Link href={href} title={label} aria-current={isActive(href) ? "page" : undefined} className={`${row} ${isActive(href) ? "bg-secondary text-secondary-content hover:bg-secondary" : ""}`}>
                  <Icon className="size-5 shrink-0" aria-hidden /> <span className={hidden}>{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="space-y-1 border-t border-white/15 pt-3">
          <li>
            <Link href="/" title="Back to Home" className={row}>
              <House className="size-5 shrink-0" aria-hidden /> <span className={hidden}>Back to Home</span>
            </Link>
          </li>
          <li>
            <button type="button" title="Logout" className={`${row} cursor-pointer`} onClick={logout}>
              <LogOut className="size-5 shrink-0" aria-hidden /> <span className={hidden}>Logout</span>
            </button>
          </li>
        </ul>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-base-300 bg-base-100/85 px-4 backdrop-blur-md sm:px-6">
          <button type="button" className="btn btn-square btn-ghost lg:hidden" aria-label="Open menu" onClick={() => setOpenOn(pathname)}>
            <Menu />
          </button>
          <button type="button" className="btn btn-square btn-ghost hidden lg:inline-flex" aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={() => setCollapsed(!isCollapsed)}>
            {isCollapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
          </button>
          <Link href="/dashboard/profile" className="flex min-w-0 items-center gap-3">
            <span className="min-w-0 text-right leading-tight">
              <span className="block truncate font-semibold">{data.user.name}</span>
              <span className="flex items-center justify-end gap-1 text-sm">
                {role === "operator" && data.user.isVerified && <BadgeCheck className="size-4 text-success" aria-label="Verified" />}
                {ROLE_LABELS[role]}
              </span>
            </span>
            <Avatar name={data.user.name} image={data.user.image} />
          </Link>
        </header>
        {/* The space at the bottom keeps the theme button off the last row of a table. */}
        <main className="flex-1 p-4 pb-24 sm:p-6 sm:pb-24 lg:p-8 lg:pb-24">
          <PageFade>{children}</PageFade>
        </main>
      </div>
    </div>
  );
}
