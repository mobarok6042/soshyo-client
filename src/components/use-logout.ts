"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { clearToken } from "@/lib/api";
import { signOut } from "@/lib/auth-client";

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  return async () => {
    const { error } = await signOut();
    if (error) return void toast.error("Could not log out. Please try again.");
    // Nothing of this account may stay behind for the next person on this browser.
    clearToken();
    queryClient.clear();
    router.push("/");
    toast.success("You are logged out");
  };
}
