"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { api, errorMessage } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { DISTRICTS, PHONE_PATTERN } from "@/lib/constants";
import { closedReason, formatKg, formatMoney } from "@/lib/format";
import type { Batch, PaymentMethod } from "@/lib/types";
import { Modal } from "./confirm-dialog";
import { Field } from "./field";

type Buyer = { name: string; email: string; phone?: string | null; district?: string | null; address?: string | null };
type Values = { buyerPhone: string; deliveryDistrict: string; deliveryAddress: string; quantityKg: number };

const METHODS: Record<PaymentMethod, { name: string; text: string }> = {
  stripe: { name: "Stripe", text: "Card" },
  sslcommerz: { name: "SSLCommerz", text: "Card, bKash, Nagad" },
};

export function OrderPanel({ batch }: { batch: Batch }) {
  const { data, isPending } = useSession();
  const [isOpen, setOpen] = useState(false);
  const closed = closedReason(batch);

  if (closed) {
    return (
      <>
        <button type="button" className="btn btn-lg w-full" disabled>
          Pre-order Now
        </button>
        <p className="mt-2 text-center font-medium text-error">{closed}</p>
      </>
    );
  }
  if (isPending) return <div className="skeleton h-12 w-full" />;
  if (!data) {
    return (
      <Link href={`/login?next=${encodeURIComponent(`/batches/${batch._id}`)}`} className="btn btn-secondary btn-lg w-full">
        Pre-order Now
      </Link>
    );
  }
  if (data.user.role !== "user") {
    return (
      <>
        <button type="button" className="btn btn-lg w-full" disabled>
          Pre-order Now
        </button>
        <p className="mt-2 text-center">Only buyers can place orders.</p>
      </>
    );
  }
  return (
    <>
      <button type="button" className="btn btn-secondary btn-lg w-full" onClick={() => setOpen(true)}>
        Pre-order Now
      </button>
      {isOpen && (
        <Modal title="Pre-order this harvest" onClose={() => setOpen(false)}>
          <OrderForm batch={batch} buyer={data.user} />
        </Modal>
      )}
    </>
  );
}

function OrderForm({ batch, buyer }: { batch: Batch; buyer: Buyer }) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    mode: "onChange",
    defaultValues: {
      buyerPhone: buyer.phone ?? "",
      deliveryDistrict: buyer.district ?? "",
      deliveryAddress: buyer.address ?? "",
      quantityKg: Math.min(batch.minOrderKg, batch.availableKg),
    },
  });
  const { data: methods, error: methodsError } = useQuery({
    queryKey: ["payment-methods"],
    queryFn: () => api<PaymentMethod[]>("/payment/methods"),
  });
  const [chosen, setChosen] = useState<PaymentMethod>();
  const method = chosen ?? methods?.[0];
  const quantity = useWatch({ control, name: "quantityKg" });
  const kg = Number.isFinite(quantity) && quantity > 0 ? quantity : 0;
  const total = kg * batch.pricePerKg + batch.deliveryCharge;

  async function onSubmit(values: Values) {
    try {
      const { url } = await api<{ url: string }>("/orders", {
        method: "POST",
        body: { ...values, batchId: batch._id, paymentMethod: method },
      });
      toast.success("Opening the payment page");
      window.location.assign(url);
    } catch (error) {
      toast.error(errorMessage(error));
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name">
          <input className="input w-full" value={buyer.name} readOnly disabled />
        </Field>
        <Field label="Email">
          <input className="input w-full" value={buyer.email} readOnly disabled />
        </Field>
        <Field label="Phone" error={errors.buyerPhone?.message}>
          <input
            type="tel"
            className="input w-full"
            placeholder="01XXXXXXXXX"
            {...register("buyerPhone", {
              required: "Enter your phone number",
              pattern: { value: PHONE_PATTERN, message: "Enter a valid Bangladeshi number" },
            })}
          />
        </Field>
        <Field label="Delivery district" error={errors.deliveryDistrict?.message}>
          <select className="select w-full" {...register("deliveryDistrict", { required: "Choose a district" })}>
            <option value="" disabled>
              Choose
            </option>
            {DISTRICTS.map((district) => (
              <option key={district}>{district}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Delivery address" error={errors.deliveryAddress?.message}>
        <textarea
          rows={2}
          className="textarea w-full"
          {...register("deliveryAddress", { validate: (v) => v.trim().length >= 5 || "Enter your full address" })}
        />
      </Field>
      <Field
        label="Quantity (kg)"
        error={errors.quantityKg?.message}
        hint={`Minimum ${formatKg(batch.minOrderKg)}, ${formatKg(batch.availableKg)} available`}
      >
        <input
          type="number"
          inputMode="numeric"
          step={1}
          className="input w-full"
          {...register("quantityKg", {
            valueAsNumber: true,
            validate: {
              whole: (v) => Number.isInteger(v) || "Enter a whole number of kg",
              min: (v) => v >= batch.minOrderKg || `The minimum order is ${batch.minOrderKg} kg`,
              max: (v) => v <= batch.availableKg || `Only ${batch.availableKg} kg is available`,
            },
          })}
        />
      </Field>
      <dl className="space-y-1 rounded-field bg-base-200 p-4" aria-live="polite">
        <div className="flex justify-between">
          <dt>
            {formatKg(kg)} × {formatMoney(batch.pricePerKg)}
          </dt>
          <dd>{formatMoney(kg * batch.pricePerKg)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Delivery charge</dt>
          <dd>{formatMoney(batch.deliveryCharge)}</dd>
        </div>
        <div className="flex justify-between border-t border-base-300 pt-2 text-lg font-bold">
          <dt>Total</dt>
          <dd>{formatMoney(total)}</dd>
        </div>
      </dl>
      {methods && methods.length > 1 && (
        <fieldset>
          <legend className="mb-2 font-medium">Pay with</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {methods.map((key) => (
              <label
                key={key}
                className="flex cursor-pointer items-center gap-3 rounded-field border border-base-300 p-3 has-checked:border-primary has-checked:bg-base-200"
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  className="radio radio-primary radio-sm"
                  checked={method === key}
                  onChange={() => setChosen(key)}
                />
                <span>
                  <span className="block font-semibold">{METHODS[key].name}</span>
                  <span className="block text-sm">{METHODS[key].text}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      {(methodsError || methods?.length === 0) && (
        <p className="text-error">Online payment is not available right now. Please try again later.</p>
      )}
      <button type="submit" className="btn btn-secondary w-full" disabled={isSubmitting || !method}>
        {isSubmitting && <span className="loading loading-spinner loading-sm" />} Pay {formatMoney(total)}
        {method && ` with ${METHODS[method].name}`}
      </button>
    </form>
  );
}
