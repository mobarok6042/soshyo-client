"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { PageLoader } from "@/components/states";
import { useSession } from "@/lib/auth-client";
import { dashboardPath } from "@/lib/navigation";

export default function DashboardIndex() {
  const { data } = useSession();
  const router = useRouter();
  const role = data?.user.role;
  useEffect(() => {
    if (role) router.replace(dashboardPath(role));
  }, [role, router]);
  return <PageLoader />;
}
