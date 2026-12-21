"use client";

import { LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useSession } from "@/lib/auth-client";
import { dashboardPath, ROLE_LABELS } from "@/lib/navigation";
import type { Role } from "@/lib/types";
import { Logo } from "./logo";
import { Avatar } from "./photo";
import { useLogout } from "./use-logout";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/batches", label: "Harvest Batches" },
  { href: "/assistant", label: "AI Assistant" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const { data, isPending } = useSession();
  const logout = useLogout();
  // The path the menu was opened on: following a link changes the path, which closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const isOpen = openOn === pathname;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const links = LINKS.map(({ href, label }) => (
    <li key={href}>
      <Link
        href={href}
        aria-current={isActive(href) ? "page" : undefined}
        className={`relative block px-3 py-2 font-medium transition-colors after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:rounded-full after:bg-secondary after:transition-transform after:duration-300 hover:text-primary hover:after:scale-x-100 max-lg:after:hidden ${isActive(href) ? "text-primary after:scale-x-100 max-lg:bg-accent max-lg:text-accent-content" : "after:scale-x-0"}`}
      >
        {label}
      </Link>
    </li>
  ));

  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-base-100/85 backdrop-blur-md">
      <nav className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6" aria-label="Main">
        <Logo />
        <ul className="hidden items-center gap-1 lg:flex">{links}</ul>
        <div className="flex items-center gap-2">
          {isPending ? (
            <span className="skeleton size-10 rounded-full" />
          ) : data ? (
            <div className="dropdown dropdown-end">
              <button type="button" tabIndex={0} className="cursor-pointer rounded-full" aria-label="Account menu">
                <Avatar name={data.user.name} image={data.user.image} />
              </button>
              <div tabIndex={0} className="dropdown-content mt-2 w-60 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg">
                <div className="border-b border-base-300 px-3 pb-3 pt-2">
                  <p className="truncate font-semibold">{data.user.name}</p>
                  <span className="mt-1 inline-block rounded-selector bg-accent px-2 py-0.5 text-sm font-semibold text-accent-content">
                    {ROLE_LABELS[data.user.role as Role]}
                  </span>
                </div>
                <ul className="menu w-full px-0">
                  <li>
                    <Link href={dashboardPath(data.user.role)}>
                      <LayoutDashboard className="size-4" aria-hidden /> Dashboard
                    </Link>
                  </li>
                  <li>
                    <button type="button" onClick={logout}>
                      <LogOut className="size-4" aria-hidden /> Logout
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="hidden gap-2 sm:flex">
              <Link href="/login" className="btn btn-ghost">
                Login
              </Link>
              <Link href="/register" className="btn btn-primary">
                Register
              </Link>
            </div>
          )}
          <button
            type="button"
            className="btn btn-square btn-ghost lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => setOpenOn(isOpen ? null : pathname)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {isOpen && (
        <div className="border-t border-base-300 px-4 py-3 lg:hidden">
          <ul className="space-y-1">{links}</ul>
          {!isPending && !data && (
            <div className="mt-3 grid grid-cols-2 gap-2 sm:hidden">
              <Link href="/login" className="btn">
                Login
              </Link>
              <Link href="/register" className="btn btn-primary">
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
