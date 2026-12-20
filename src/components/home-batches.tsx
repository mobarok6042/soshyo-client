"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { api } from "@/lib/api";
import type { BatchPage } from "@/lib/types";
import { BatchCard } from "./batch-card";
import { CardSkeletons, EmptyState, ErrorState } from "./states";

export function HomeBatches() {
  const { data, error, isPending, refetch } = useQuery({
    queryKey: ["batches", "home"],
    queryFn: () => api<BatchPage>("/batches?inStock=true&limit=6", { isPublic: true }),
  });
  return (
    <section className="section">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="section-title">Open harvest batches</h2>
          <p className="mt-2 text-lg">The newest harvests you can still reserve.</p>
        </div>
        <Link href="/batches" className="btn btn-primary">
          See all batches
        </Link>
      </div>
      {error && !data ? (
        <ErrorState error={error} retry={() => void refetch()} />
      ) : data?.batches.length === 0 ? (
        <EmptyState title="No open harvest right now">
          <p>New batches are added every season. Please check again soon.</p>
        </EmptyState>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {isPending ? <CardSkeletons count={6} /> : data?.batches.map((batch, i) => <BatchCard key={batch._id} batch={batch} index={i} />)}
        </div>
      )}
    </section>
  );
}
