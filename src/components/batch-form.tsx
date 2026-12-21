"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { Sparkles } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { api, errorMessage } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { CROP_TYPES, DISTRICTS } from "@/lib/constants";
import type { Batch, Crop } from "@/lib/types";
import { Field } from "./field";
import { ImageField } from "./image-field";

type Values = {
  category: string;
  cropName: string;
  title: string;
  description: string;
  image: string;
  district: string;
  harvestDate: string;
  totalKg: number;
  pricePerKg: number;
  minOrderKg: number;
  deliveryCharge: number;
};

type Props = { batch?: Batch; onSaved: () => void };

/** Adds a batch, or edits one when "batch" is given. The crop of an existing batch is fixed. */
export function BatchForm({ batch, onSaved }: Props) {
  const { data: session } = useSession();
  const { data: crops } = useQuery({
    queryKey: ["crops"],
    queryFn: () => api<Crop[]>("/crops", { isPublic: true }),
    enabled: !batch,
  });
  const {
    register,
    handleSubmit,
    control,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    defaultValues: batch
      ? { ...batch, harvestDate: batch.harvestDate.slice(0, 10) }
      : { category: "", cropName: "", image: "", district: session?.user.district ?? "", deliveryCharge: 0 },
  });
  const soldKg = batch ? batch.totalKg - batch.availableKg : 0;

  const write = useMutation({
    mutationFn: () => {
      const { district, description, title } = getValues();
      const cropName = getValues("cropName").trim();
      const keywords = [title, description].filter(Boolean).join(". ").slice(0, 300);
      if (!cropName || !district || keywords.length < 3) {
        throw new Error("Enter the crop name and district, and write a title or a few keywords first.");
      }
      return api<{ description: string }>("/ai/describe", { method: "POST", body: { cropName, district, keywords } });
    },
    onSuccess: ({ description }) => {
      setValue("description", description, { shouldValidate: true });
      toast.success("Description written. Please check it before saving.");
    },
    onError: (error) => toast.error(errorMessage(error)),
  });

  async function onSubmit(values: Values) {
    const { category, cropName, title, description, image, district, harvestDate, totalKg, pricePerKg, minOrderKg, deliveryCharge } = values;
    const details = { title, description, image, district, harvestDate, totalKg, pricePerKg, minOrderKg, deliveryCharge };
    try {
      if (batch) await api(`/batches/${batch._id}`, { method: "PATCH", body: details });
      else await api("/batches", { method: "POST", body: { ...details, category, cropName } });
      toast.success(batch ? "Batch updated" : "Batch is open for pre-orders");
      onSaved();
    } catch (error) {
      toast.error(errorMessage(error));
    }
  }

  const positive = (v: number) => v > 0 || "Enter a number above 0";
  const whole = (v: number) => Number.isInteger(v) || "Enter a whole number";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        {batch ? (
          <>
            <Field label="Crop">
              <input className="input w-full" value={batch.category} readOnly disabled />
            </Field>
            <Field label="Crop name">
              <input className="input w-full" value={batch.cropName} readOnly disabled />
            </Field>
          </>
        ) : (
          <>
            <Field label="Crop" error={errors.category?.message}>
              <select className="select w-full" {...register("category", { required: "Choose a crop" })}>
                <option value="" disabled>Choose</option>
                {CROP_TYPES.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </Field>
            <Field label="Crop name" error={errors.cropName?.message}>
              <input
                className="input w-full"
                placeholder="Himsagar Mango"
                list="known-crops"
                maxLength={60}
                autoComplete="off"
                {...register("cropName", { validate: (v) => v.trim().length >= 2 || "Enter the crop name" })}
              />
            </Field>
            <datalist id="known-crops">
              {crops?.map((crop) => <option key={crop._id} value={crop.name} />)}
            </datalist>
          </>
        )}
        <Field label="District" error={errors.district?.message}>
          <select className="select w-full" {...register("district", { required: "Choose a district" })}>
            <option value="" disabled>Choose</option>
            {DISTRICTS.map((district) => (
              <option key={district}>{district}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Title" error={errors.title?.message}>
        <input className="input w-full" placeholder="Rajshahi Himsagar Mango, early harvest" {...register("title", { validate: (v) => v?.trim().length >= 5 || "Use at least 5 characters" })} />
      </Field>
      <div>
        <Field label="Description" error={errors.description?.message} hint="Write about the farm, the quality and the packing">
          <textarea rows={5} className="textarea w-full" {...register("description", { validate: (v) => v?.trim().length >= 20 || "Use at least 20 characters" })} />
        </Field>
        <button type="button" className="btn btn-sm mt-2" disabled={write.isPending} onClick={() => write.mutate()}>
          {write.isPending ? <span className="loading loading-spinner loading-xs" /> : <Sparkles className="size-4" aria-hidden />}
          Write it with AI
        </button>
      </div>
      <Controller
        control={control}
        name="image"
        rules={{ validate: (v) => /^https?:\/\/\S+\.\S+/.test(v) || "Add a photo" }}
        render={({ field, fieldState }) => <ImageField value={field.value} onChange={field.onChange} error={fieldState.error?.message} />}
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Field label="Harvest date" error={errors.harvestDate?.message}>
          <input type="date" className="input w-full" {...register("harvestDate", { required: "Choose a date", validate: (v) => new Date(v) > new Date() || "Choose a future date" })} />
        </Field>
        <Field label="Total kg" error={errors.totalKg?.message} hint={soldKg ? `${soldKg} kg already sold` : undefined}>
          <input type="number" className="input w-full" {...register("totalKg", { valueAsNumber: true, validate: { positive, whole, sold: (v) => v >= soldKg || `Cannot be lower than the ${soldKg} kg already sold` } })} />
        </Field>
        <Field label="Price per kg (BDT)" error={errors.pricePerKg?.message}>
          <input type="number" step="any" className="input w-full" {...register("pricePerKg", { valueAsNumber: true, validate: positive })} />
        </Field>
        <Field label="Minimum order (kg)" error={errors.minOrderKg?.message}>
          <input type="number" className="input w-full" {...register("minOrderKg", { valueAsNumber: true, validate: { positive, whole, fits: (v, all) => !(v > all.totalKg) || "Cannot be more than the total kg" } })} />
        </Field>
        <Field label="Delivery charge (BDT)" error={errors.deliveryCharge?.message}>
          <input type="number" step="any" className="input w-full" {...register("deliveryCharge", { valueAsNumber: true, validate: (v) => v >= 0 || "Enter 0 or more" })} />
        </Field>
      </div>
      {!batch && (
        <dl className="grid gap-4 rounded-field bg-base-200 p-4 sm:grid-cols-3">
          {[["Operator", session?.user.name], ["Email", session?.user.email], ["Farm", session?.user.farmName]].map(([label, value]) => (
            <div key={label} className="min-w-0">
              <dt className="text-sm">{label}</dt>
              <dd className="truncate font-semibold">{value || "Add it in your profile"}</dd>
            </div>
          ))}
        </dl>
      )}
      <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
        {isSubmitting && <span className="loading loading-spinner loading-sm" />} {batch ? "Save changes" : "Add batch"}
      </button>
    </form>
  );
}
