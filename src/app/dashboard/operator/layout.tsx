import type { ReactNode } from "react";
import { RoleGate } from "@/components/role-gate";

export default function OperatorLayout({ children }: { children: ReactNode }) {
  return <RoleGate role="operator">{children}</RoleGate>;
}
