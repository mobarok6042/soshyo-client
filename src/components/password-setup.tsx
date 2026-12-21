"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { api, errorMessage } from "@/lib/api";
import { PASSWORD_HINT, PASSWORD_RULES } from "@/lib/constants";
import { useLoginAccounts } from "@/lib/use-login-accounts";
import { Field } from "./field";

type Values = { password: string; repeat: string };

/** Lets someone who registered with Google also log in with their email and a password. */
export function PasswordSetup({ userId, email }: { userId: string; email: string }) {
  const queryClient = useQueryClient();
  const { data: accounts } = useLoginAccounts(userId);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>();
  if (!accounts || accounts.some((account) => account.providerId === "credential")) return null;

  async function onSubmit({ password }: Values) {
    try {
      await api("/account/password", { method: "POST", body: { password } });
      toast.success("Password saved. You can now log in with your email too.");
      await queryClient.invalidateQueries({ queryKey: ["login-accounts", userId] });
    } catch (error) {
      toast.error(errorMessage(error));
    }
  }

  return (
    <section className="mt-8 border-t border-base-300 pt-6">
      <h2 className="text-xl font-semibold">Set a password</h2>
      <p className="mt-2">You registered with Google. Add a password to also log in with your email.</p>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4" noValidate>
        {/* Tells password managers which account the new password belongs to. */}
        <input type="email" autoComplete="username" value={email} readOnly hidden />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="New password" error={errors.password?.message} hint={PASSWORD_HINT}>
            <input type="password" autoComplete="new-password" className="input w-full" {...register("password", PASSWORD_RULES)} />
          </Field>
          <Field label="Repeat the password" error={errors.repeat?.message}>
            <input
              type="password"
              autoComplete="new-password"
              className="input w-full"
              {...register("repeat", { validate: (v, all) => v === all.password || "The passwords do not match" })}
            />
          </Field>
        </div>
        <button type="submit" className="btn" disabled={isSubmitting}>
          {isSubmitting && <span className="loading loading-spinner loading-sm" />} Set password
        </button>
      </form>
    </section>
  );
}
