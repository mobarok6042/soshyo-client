"use client";

import { Suspense } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { StatusBadge } from "@/components/badges";
import { PageHeader } from "@/components/dashboard-ui";
import { Field } from "@/components/field";
import { GoogleConnection } from "@/components/google-connection";
import { ImageField } from "@/components/image-field";
import { PasswordSetup } from "@/components/password-setup";
import { Avatar } from "@/components/photo";
import { clearToken } from "@/lib/api";
import { authClient, useSession } from "@/lib/auth-client";
import { DISTRICTS, PHONE_PATTERN } from "@/lib/constants";
import { ROLE_LABELS } from "@/lib/navigation";
import type { Role } from "@/lib/types";

type User = NonNullable<ReturnType<typeof useSession>["data"]>["user"];
type Values = { name: string; image: string; phone: string; district: string; address: string; farmName: string };

export default function ProfilePage() {
  const { data } = useSession();
  if (!data) return null;
  const { user } = data;
  return (
    <>
      <PageHeader title="Profile" />
      <div className="max-w-3xl rounded-box border border-base-300 bg-base-100 p-5 sm:p-8">
        <div className="mb-8 flex flex-wrap items-center gap-4">
          <Avatar name={user.name} image={user.image} size="size-20 text-3xl" />
          <div>
            <p className="font-display text-2xl font-medium">{user.name}</p>
            <p>{ROLE_LABELS[user.role as Role]}</p>
            {user.role === "operator" && <StatusBadge status={user.isVerified ? "verified" : "waiting"} />}
          </div>
        </div>
        <ProfileForm key={user.id} user={user} />
        <Suspense>
          <GoogleConnection userId={user.id} />
        </Suspense>
        <PasswordSetup userId={user.id} email={user.email} />
      </div>
    </>
  );
}

function ProfileForm({ user }: { user: User }) {
  const isOperator = user.role === "operator";
  const { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm<Values>({
    defaultValues: {
      name: user.name,
      image: user.image ?? "",
      phone: user.phone ?? "",
      district: user.district ?? "",
      address: user.address ?? "",
      farmName: user.farmName ?? "",
    },
  });

  async function onSubmit({ farmName, ...values }: Values) {
    // Updating through the auth client refreshes the session, so the navbar changes at once.
    const { error } = await authClient.updateUser({ ...values, ...(isOperator ? { farmName: farmName.trim() } : {}) });
    if (error) return void toast.error(error.message ?? "Could not save your profile.");
    clearToken();
    toast.success("Profile saved");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" hint="Cannot be changed">
          <input className="input w-full" value={user.email} readOnly disabled />
        </Field>
        <Field label="Role" hint="Cannot be changed">
          <input className="input w-full" value={ROLE_LABELS[user.role as Role]} readOnly disabled />
        </Field>
        <Field label="Name" error={errors.name?.message}>
          <input className="input w-full" {...register("name", { validate: (v) => v.trim().length >= 2 || "Enter your name" })} />
        </Field>
        {isOperator && (
          <Field label="Farm name" error={errors.farmName?.message}>
            <input className="input w-full" {...register("farmName", { validate: (v) => !!v.trim() || "Enter your farm name" })} />
          </Field>
        )}
        <Field label="Phone" error={errors.phone?.message}>
          <input type="tel" className="input w-full" placeholder="01XXXXXXXXX" {...register("phone", { validate: (v) => !v || PHONE_PATTERN.test(v) || "Enter a valid Bangladeshi number" })} />
        </Field>
        <Field label="District">
          <select className="select w-full" {...register("district")}>
            <option value="">Choose</option>
            {DISTRICTS.map((district) => (
              <option key={district}>{district}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label={isOperator ? "Farm address" : "Delivery address"}>
        <textarea rows={2} className="textarea w-full" {...register("address")} />
      </Field>
      <Controller
        control={control}
        name="image"
        rules={{ validate: (v) => !v || /^https?:\/\/\S+\.\S+/.test(v) || "Enter a full link, or leave it empty" }}
        render={({ field, fieldState }) => <ImageField value={field.value} onChange={field.onChange} error={fieldState.error?.message} />}
      />
      <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
        {isSubmitting && <span className="loading loading-spinner loading-sm" />} Save profile
      </button>
    </form>
  );
}
