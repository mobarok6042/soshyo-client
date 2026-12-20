import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard-shell";
import { RoleGate } from "@/components/role-gate";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <RoleGate>
      <DashboardShell>{children}</DashboardShell>
    </RoleGate>
  );
}
