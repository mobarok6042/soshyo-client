"use client";

import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

const ERRORS: Record<string, string> = {
  email_does_not_match: "Choose the Google account that has the same email as your Soshyo account.",
  account_already_linked_to_different_user: "That Google account is already connected to another Soshyo account.",
};

/** Lets someone who registered with a password also log in with Google. */
export function GoogleConnection({ userId }: { userId: string }) {
  const error = useSearchParams().get("error");
  const [isPending, setPending] = useState(false);
  const accounts = useQuery({
    queryKey: ["login-accounts", userId],
    queryFn: async () => {
      const { data, error: failed } = await authClient.listAccounts();
      if (failed) throw new Error(failed.message ?? "Could not check your login methods.");
      return data;
    },
  });

  async function connect() {
    setPending(true);
    const { error: failed } = await authClient.linkSocial({
      provider: "google",
      callbackURL: "/dashboard/profile",
      errorCallbackURL: "/dashboard/profile",
    });
    if (failed) {
      setPending(false);
      toast.error("Google is not available right now.");
    }
  }

  const isConnected = accounts.data?.some((account) => account.providerId === "google");
  return (
    <section className="mt-8 border-t border-base-300 pt-6">
      <h2 className="text-xl font-semibold">Login with Google</h2>
      {error && !isConnected && (
        <p role="alert" className="mt-3 rounded-field bg-error/10 p-3 text-error">
          {ERRORS[error] ?? "Google was not connected. Please try again."}
        </p>
      )}
      {accounts.isPending ? (
        <div className="skeleton mt-3 h-10 w-44" />
      ) : accounts.isError ? (
        <p className="mt-2 text-error">{accounts.error.message}</p>
      ) : isConnected ? (
        <p className="mt-2">Connected. You can log in with Google.</p>
      ) : (
        <>
          <p className="mt-2">Connect the Google account that uses your Soshyo email, and you can log in without a password.</p>
          <button type="button" className="btn mt-3" onClick={connect} disabled={isPending}>
            {isPending && <span className="loading loading-spinner loading-sm" />} Connect Google
          </button>
        </>
      )}
    </section>
  );
}
