"use client";

import { Clock } from "lucide-react";
import { useSession } from "@/lib/auth-client";

export function VerificationBanner() {
  const { data } = useSession();
  if (!data || data.user.isVerified) return null;
  return (
    <div role="status" className="mb-6 flex gap-3 rounded-box bg-secondary p-4 font-medium text-secondary-content">
      <Clock className="mt-0.5 size-5 shrink-0" aria-hidden />
      Your account is waiting for admin verification. You can create batches after you are verified.
    </div>
  );
}
