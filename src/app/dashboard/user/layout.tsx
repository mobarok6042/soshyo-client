import type { ReactNode } from "react";
import { RoleGate } from "@/components/role-gate";

export default function UserLayout({ children }: { children: ReactNode }) {
  return <RoleGate role="user">{children}</RoleGate>;
}
