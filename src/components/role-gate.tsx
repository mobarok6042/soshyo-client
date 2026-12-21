"use client";

import { ShieldX } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useSession } from "@/lib/auth-client";
import { dashboardPath } from "@/lib/navigation";
import type { Role } from "@/lib/types";
import { ErrorState, PageLoader } from "./states";

/**
 * Shows a private page only to a logged-in account, optionally of one role.
 * It waits for the session check first, so reloading never bounces a logged-in user to /login.
 */
export function RoleGate({ role, children }: { role?: Role; children: ReactNode }) {
  const { data, isPending, error, refetch } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const isLoggedOut = !isPending && !error && !data;

  useEffect(() => {
    if (isLoggedOut) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [isLoggedOut, pathname, router]);

  if (error && !data) {
    return (
      <div className="p-6">
        <ErrorState error={new Error("We could not check your login.")} retry={() => void refetch()} />
      </div>
    );
  }
  if (!data) return <PageLoader />;
  if (role && data.user.role !== role) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
        <ShieldX className="size-12 text-error" aria-hidden />
        <h1 className="text-4xl font-medium">Forbidden</h1>
        <p>This page belongs to a different type of account.</p>
        <Link href={dashboardPath(data.user.role)} className="btn btn-primary">
          Go to my dashboard
        </Link>
      </div>
    );
  }
  return children;
}
