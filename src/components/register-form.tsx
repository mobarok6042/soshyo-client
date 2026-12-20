"use client";

import { ShoppingBasket, Tractor } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { signUp } from "@/lib/auth-client";
import { DISTRICTS, PHONE_PATTERN } from "@/lib/constants";
import { Field } from "./field";
import { GoogleButton } from "./google-button";

type Values = {
  role: "user" | "operator";
  name: string;
  email: string;
  password: string;
  phone: string;
  district: string;
  farmName: string;
};

const ACCOUNT_TYPES = [
  { value: "user", label: "User", note: "I want to buy", Icon: ShoppingBasket },
  { value: "operator", label: "Operator", note: "We are a farmer group", Icon: Tractor },
] as const;

export function RegisterForm() {
  const params = useSearchParams();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ defaultValues: { role: params.get("type") === "operator" ? "operator" : "user", district: "" } });
  const role = useWatch({ control, name: "role" });

  async function onSubmit({ farmName, ...values }: Values) {
    const { error } = await signUp.email({
      ...values,
      ...(values.role === "operator" ? { farmName: farmName.trim() } : {}),
    });
    if (error) toast.error(error.message ?? "Could not create the account. Please try again.");
    else toast.success("Your account is ready");
  }

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <fieldset>
          <legend className="mb-1 font-medium">Account type</legend>
          <div className="grid grid-cols-2 gap-3">
            {ACCOUNT_TYPES.map(({ value, label, note, Icon }) => (
              <label
                key={value}
                className="cursor-pointer rounded-field border border-base-300 p-3 has-checked:border-primary has-checked:bg-accent has-focus-visible:outline-2 has-focus-visible:outline-primary"
              >
                <input type="radio" value={value} className="sr-only" {...register("role")} />
                <Icon className="mb-1 size-5 text-primary" aria-hidden />
                <span className="block font-semibold">{label}</span>
                <span className="block text-sm">{note}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <Field label="Full name" error={errors.name?.message}>
          <input autoComplete="name" className="input w-full" {...register("name", { validate: (v) => v.trim().length >= 2 || "Enter your full name" })} />
        </Field>
        {role === "operator" && (
          <Field label="Farm / group name" error={errors.farmName?.message}>
            <input className="input w-full" {...register("farmName", { validate: (v) => !!v?.trim() || "Enter your farm or group name" })} />
          </Field>
        )}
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
        <Field label="Password" error={errors.password?.message} hint="At least 6 characters, with an uppercase and a lowercase letter">
          <input
            type="password"
            autoComplete="new-password"
            className="input w-full"
            {...register("password", {
              required: "Choose a password",
              validate: {
                length: (v) => v.length >= 6 || "Use at least 6 characters",
                upper: (v) => /[A-Z]/.test(v) || "Add an uppercase letter",
                lower: (v) => /[a-z]/.test(v) || "Add a lowercase letter",
              },
            })}
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Phone" error={errors.phone?.message}>
            <input
              type="tel"
              autoComplete="tel"
              placeholder="01XXXXXXXXX"
              className="input w-full"
              {...register("phone", {
                required: "Enter your phone number",
                pattern: { value: PHONE_PATTERN, message: "Enter a valid Bangladeshi number" },
              })}
            />
          </Field>
          <Field label="District" error={errors.district?.message}>
            <select className="select w-full" {...register("district", { required: "Choose your district" })}>
              <option value="" disabled>
                Choose
              </option>
              {DISTRICTS.map((district) => (
                <option key={district}>{district}</option>
              ))}
            </select>
          </Field>
        </div>
        <button type="submit" className="btn btn-primary w-full" disabled={isSubmitting}>
          {isSubmitting && <span className="loading loading-spinner loading-sm" />} Create account
        </button>
      </form>
      <div className="divider">or</div>
      <GoogleButton />
      <p className="mt-6 text-center">
        Already have an account?{" "}
        <Link href={`/login${params.size ? `?${params}` : ""}`} className="link link-primary font-semibold">
          Login
        </Link>
      </p>
    </>
  );
}
