"use client";

import { CircleAlert, Wheat } from "lucide-react";
import type { ReactNode } from "react";
import { errorMessage } from "@/lib/api";

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-box border border-dashed border-base-300 px-6 py-14 text-center">
      <Wheat className="size-10 text-primary" aria-hidden />
      <h3 className="text-xl font-semibold">{title}</h3>
      {children}
    </div>
  );
}

export function ErrorState({ error, retry }: { error: unknown; retry?: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-center gap-3 rounded-box border border-error/30 px-6 py-12 text-center">
      <CircleAlert className="size-9 text-error" aria-hidden />
      <p>{errorMessage(error)}</p>
      {retry && (
        <button type="button" className="btn btn-sm" onClick={retry}>
          Try again
        </button>
      )}
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="flex flex-1 items-center justify-center py-32" role="status">
      <span className="loading loading-spinner loading-lg text-primary" />
      <span className="sr-only">Loading</span>
    </div>
  );
}

export function TableSkeleton() {
  return (
    <div className="space-y-3" aria-hidden>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="skeleton h-14 w-full" />
      ))}
    </div>
  );
}

export function CardSkeletons({ count }: { count: number }) {
  return Array.from({ length: count }, (_, i) => (
    <div key={i} className="overflow-hidden rounded-box border border-base-300" aria-hidden>
      <div className="skeleton aspect-[4/3] w-full rounded-none" />
      <div className="space-y-3 p-5">
        <div className="skeleton h-6 w-3/4" />
        <div className="skeleton h-4 w-1/2" />
        <div className="skeleton h-20 w-full" />
        <div className="skeleton h-10 w-full" />
      </div>
    </div>
  ));
}
