"use client";

import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { api, errorMessage } from "@/lib/api";
import { CATEGORIES } from "@/lib/constants";
import { seasonMonths } from "@/lib/season";
import type { Crop } from "@/lib/types";
import { Field } from "./field";
import { ImageField } from "./image-field";

type Values = Pick<Crop, "name" | "category" | "image" | "season" | "description">;

export function CropForm({ crop, onSaved }: { crop?: Crop; onSaved: () => void }) {
  const { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm<Values>({
    defaultValues: crop ?? { name: "", category: "", image: "", season: "", description: "" },
  });

  async function onSubmit({ name, category, image, season, description }: Values) {
    const body = { name, category, image, season, description };
    try {
      if (crop) await api(`/crops/${crop._id}`, { method: "PATCH", body });
      else await api("/crops", { method: "POST", body });
      toast.success(crop ? "Crop updated" : "Crop added");
      onSaved();
    } catch (error) {
      toast.error(errorMessage(error));
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Field label="Name" error={errors.name?.message}>
        <input className="input w-full" {...register("name", { validate: (v) => v.trim().length >= 2 || "Enter the crop name" })} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Category" error={errors.category?.message}>
          <select className="select w-full" {...register("category", { required: "Choose a category" })}>
            <option value="" disabled>Choose</option>
            {CATEGORIES.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </Field>
        <Field label="Season" error={errors.season?.message}>
          <input className="input w-full" placeholder="May to July" {...register("season", { validate: (v) => seasonMonths(v).length > 0 || 'Write months, like "May to July"' })} />
        </Field>
      </div>
      <Field label="Description" error={errors.description?.message}>
        <textarea rows={3} className="textarea w-full" {...register("description", { validate: (v) => v.trim().length >= 10 || "Use at least 10 characters" })} />
      </Field>
      <Controller
        control={control}
        name="image"
        rules={{ validate: (v) => /^https?:\/\/\S+\.\S+/.test(v) || "Add a photo" }}
        render={({ field, fieldState }) => <ImageField value={field.value} onChange={field.onChange} error={fieldState.error?.message} />}
      />
      <button type="submit" className="btn btn-primary w-full" disabled={isSubmitting}>
        {isSubmitting && <span className="loading loading-spinner loading-sm" />} {crop ? "Save changes" : "Add crop"}
      </button>
    </form>
  );
}
