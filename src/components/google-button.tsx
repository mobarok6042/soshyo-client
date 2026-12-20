"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { signIn } from "@/lib/auth-client";
import { safeNext } from "@/lib/navigation";

export function GoogleButton() {
  const next = safeNext(useSearchParams().get("next"));
  const [isPending, setPending] = useState(false);

  async function handleClick() {
    setPending(true);
    const { error } = await signIn.social({
      provider: "google",
      callbackURL: next ?? "/dashboard",
      errorCallbackURL: "/login?error=google",
    });
    if (error) {
      setPending(false);
      toast.error("Google login is not available right now.");
    }
  }

  return (
    <button type="button" className="btn w-full" onClick={handleClick} disabled={isPending}>
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
        <path fill="#4285F4" d="M22.6 12.3c0-.8-.1-1.500-.2-2.300H12v4.300h5.900a5 5 0 0 1-2.200 3.300v2.800h3.600c2.100-1.900 3.300-4.800 3.300-8.100Z" />
        <path fill="#34A853" d="M12 23c3 0 5.500-1 7.300-2.600l-3.600-2.800c-1 .7-2.300 1.100-3.700 1.100-2.900 0-5.300-1.900-6.200-4.500H2.200V17A11 11 0 0 0 12 23Z" />
        <path fill="#FBBC05" d="M5.800 14.100a6.600 6.600 0 0 1 0-4.200V7H2.200a11 11 0 0 0 0 9.900l3.600-2.800Z" />
        <path fill="#EA4335" d="M12 5.400c1.600 0 3.100.6 4.200 1.600l3.200-3.100A11 11 0 0 0 2.200 7l3.600 2.900C6.700 7.300 9.100 5.400 12 5.400Z" />
      </svg>
      Continue with Google
    </button>
  );
}
