"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { clearToken } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { dashboardPath, safeNext } from "@/lib/navigation";
import { PageLoader } from "./states";

/** For /login and /register. As soon as there is a session, it moves on to the page the visitor wanted. */
export function GuestOnly({ children }: { children: ReactNode }) {
  const { data } = useSession();
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const role = data?.user.role;

  useEffect(() => {
    if (!role) return;
    clearToken();
    router.replace(next ?? dashboardPath(role));
  }, [role, next, router]);

  return data ? <PageLoader /> : children;
}
