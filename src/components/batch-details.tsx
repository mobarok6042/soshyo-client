"use client";

import { useQuery } from "@tanstack/react-query";
import { notFound } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { formatDate, formatKg, formatMoney } from "@/lib/format";
import type { BatchWithReviews } from "@/lib/types";
import { StatusBadge } from "./badges";
import { OrderPanel } from "./order-panel";
import { Photo } from "./photo";
import { FarmScore, Stars } from "./rating";
import { ErrorState, PageLoader } from "./states";

export function BatchDetails({ id }: { id: string }) {
  const { data: batch, error, refetch } = useQuery({
    queryKey: ["batch", id],
    queryFn: () => api<BatchWithReviews>(`/batches/${encodeURIComponent(id)}`, { isPublic: true }),
  });

  if (error instanceof ApiError && error.status === 404) notFound();
  if (error && !batch) {
    return (
      <div className="section">
        <ErrorState error={error} retry={() => void refetch()} />
      </div>
    );
  }
  if (!batch) return <PageLoader />;

  const facts = [
    ["Crop", `${batch.cropName} (${batch.category})`],
    ["Grown in", batch.district],
    ["Harvest date", formatDate(batch.harvestDate)],
    ["Minimum order", formatKg(batch.minOrderKg)],
    ["Delivery charge", `${formatMoney(batch.deliveryCharge)} per order`],
  ];

  return (
    <article className="section grid gap-10 lg:grid-cols-[3fr_2fr]">
      <div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-box bg-base-200">
          <Photo src={batch.image} alt={batch.cropName} priority />
        </div>
        <h2 className="mt-8 text-2xl font-semibold">About this harvest</h2>
        <p className="mt-3 max-w-prose whitespace-pre-line text-lg leading-relaxed">{batch.description}</p>
        <h2 className="mt-8 text-2xl font-semibold">Who grows it</h2>
        <p className="mt-3 text-lg">
          <strong>{batch.farmName}</strong>, run by {batch.operatorName} in {batch.district}. <FarmScore rating={batch.farmRating} />
        </p>
        {batch.reviews.length > 0 && (
          <>
            <h2 className="mt-8 text-2xl font-semibold">What buyers say about this farm</h2>
            <ul className="mt-3 divide-y divide-base-300">
              {batch.reviews.map((review) => (
                <li key={review._id} className="py-4">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <Stars value={review.rating} /> <strong>{review.buyer}</strong> <span className="text-sm">{formatDate(review.reviewedAt)}</span>
                  </p>
                  {review.review && <p className="mt-1.5 break-words">{review.review}</p>}
                  <p className="mt-1 text-sm">Ordered: {review.batchTitle}</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
      <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
        <div>
          <StatusBadge status={batch.status} />
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{batch.title}</h1>
        </div>
        <p>
          <span className="font-display text-4xl font-bold text-primary">{formatMoney(batch.pricePerKg)}</span> per kg
        </p>
        <dl className="divide-y divide-dashed divide-base-300 border-y border-dashed border-base-300">
          {facts.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 py-2.5">
              <dt>{label}</dt>
              <dd className="text-right font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <div>
          <p className="mb-2 flex justify-between">
            <span className="font-semibold">{formatKg(batch.availableKg)} left</span>
            <span>of {formatKg(batch.totalKg)}</span>
          </p>
          <progress className="progress progress-primary h-3 w-full" value={batch.availableKg} max={batch.totalKg} aria-label="Kg still available" />
        </div>
        <OrderPanel batch={batch} />
      </div>
    </article>
  );
}
