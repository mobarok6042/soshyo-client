import type { Role } from "./types";

export const dashboardPath = (role?: string | null) =>
  role === "admin" || role === "operator" ? `/dashboard/${role}` : "/dashboard/user";

export const ROLE_LABELS: Record<Role, string> = { user: "User", operator: "Operator", admin: "Admin" };

/** Accepts only a path on this site, so a login link can never send someone elsewhere. */
export function safeNext(next: string | null) {
  return next && /^\/(?![/\\])/.test(next) ? next : null;
}
