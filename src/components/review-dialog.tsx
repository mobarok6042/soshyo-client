"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Star } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { api, errorMessage } from "@/lib/api";
import type { Order } from "@/lib/types";
import { Modal } from "./confirm-dialog";
import { Field } from "./field";

export function ReviewDialog({ order, onClose }: { order: Order; onClose: () => void }) {
  const queryClient = useQueryClient();
  const [rating, setRating] = useState(order.rating ?? 0);
  const [review, setReview] = useState(order.review ?? "");
  const save = useMutation({
    mutationFn: () => api<Order>(`/orders/my/${order.tranId}/review`, { method: "PATCH", body: { rating, review } }),
    onSuccess: () => {
      toast.success("Thank you for your review");
      for (const key of ["my-orders", "batches", "batch"]) void queryClient.invalidateQueries({ queryKey: [key] });
      onClose();
    },
    onError: (error) => toast.error(errorMessage(error)),
  });

  return (
    <Modal title="Review this harvest" onClose={onClose}>
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          save.mutate();
        }}
      >
        <p>
          {order.batchTitle}, by {order.farmName}
        </p>
        <fieldset>
          <legend className="mb-1 font-medium">Your rating</legend>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <label key={star} className="cursor-pointer rounded-field p-1 has-focus-visible:outline-2 has-focus-visible:outline-primary">
                <input type="radio" name="rating" value={star} checked={rating === star} onChange={() => setRating(star)} className="sr-only" />
                <Star className={`size-8 ${star <= rating ? "fill-secondary text-secondary" : "text-base-content/40"}`} aria-hidden />
                <span className="sr-only">{star === 1 ? "1 star" : `${star} stars`}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <Field label="Your review (optional)" hint="Shown publicly with your first name">
          <textarea rows={3} maxLength={500} className="textarea w-full" value={review} onChange={(event) => setReview(event.target.value)} />
        </Field>
        <button type="submit" className="btn btn-primary w-full" disabled={!rating || save.isPending}>
          {save.isPending && <span className="loading loading-spinner loading-sm" />} Save review
        </button>
      </form>
    </Modal>
  );
}
