"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { signIn } from "@/lib/auth-client";
import { Field } from "./field";
import { GoogleButton } from "./google-button";

type Values = { email: string; password: string };

export function LoginForm() {
  const params = useSearchParams();
  const error = params.get("error");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>();

  async function onSubmit(values: Values) {
    const { error } = await signIn.email(values);
    if (error) toast.error(error.message ?? "Could not log in. Please try again.");
    else toast.success("Welcome back");
  }

  return (
    <>
      {error && (
        <p role="alert" className="mb-4 rounded-field bg-error/10 p-3 text-error">
          {error === "account_not_linked"
            ? "You already have an account with this email. Log in with your password, then choose Connect Google on your Profile page."
            : "Google login did not finish. Please try again."}
        </p>
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Field label="Email" error={errors.email?.message}>
          <input
            type="email"
            autoComplete="email"
            className="input w-full"
            {...register("email", {
              required: "Enter your email",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
            })}
          />
        </Field>
        <Field label="Password" error={errors.password?.message}>
          <input
            type="password"
            autoComplete="current-password"
            className="input w-full"
            {...register("password", { required: "Enter your password" })}
          />
        </Field>
        <button type="submit" className="btn btn-primary w-full" disabled={isSubmitting}>
          {isSubmitting && <span className="loading loading-spinner loading-sm" />} Login
        </button>
      </form>
      <div className="divider">or</div>
      <GoogleButton />
      <p className="mt-6 text-center">
        New to Soshyo?{" "}
        <Link href={`/register${params.size ? `?${params}` : ""}`} className="link link-primary font-semibold">
          Create an account
        </Link>
      </p>
    </>
  );
}
