"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { FormEvent } from "react";
import { api } from "@/lib/api";
import { BATCH_CATEGORIES, DISTRICTS } from "@/lib/constants";
import type { BatchPage } from "@/lib/types";
import { BatchCard } from "./batch-card";
import { CardSkeletons, EmptyState, ErrorState } from "./states";

const SORTS = [
  { value: "", label: "Newest first" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "harvest-soon", label: "Harvest Date: Soonest" },
];

/** Every filter lives in the URL, so a reload or a shared link shows the same results. */
export function BatchBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const get = (key: string) => params.get(key) ?? "";
  const page = Math.max(1, Number(get("page")) || 1);

  const { data, error, isPending, isPlaceholderData, refetch } = useQuery({
    queryKey: ["batches", params.toString()],
    queryFn: () => {
      const query = new URLSearchParams(params);
      query.set("limit", "9");
      return api<BatchPage>(`/batches?${query}`, { isPublic: true });
    },
    placeholderData: keepPreviousData,
  });

  function go(changes: Record<string, string>) {
    const query = new URLSearchParams(params);
    query.delete("page"); // any change of search, filter or sort starts again from page 1
    for (const [key, value] of Object.entries(changes)) {
      if (value) query.set(key, value);
      else query.delete(key);
    }
    router.push(`${pathname}${query.size ? `?${query}` : ""}`, { scroll: "page" in changes });
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    go({ search: String(new FormData(event.currentTarget).get("search")).trim() });
  }

  const hasFilters = ["search", "category", "district"].some(get);

  return (
    <>
      <div className="mb-8 grid gap-3 rounded-box border border-base-300 bg-base-200 p-4 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <form onSubmit={handleSearch} role="search" className="join w-full">
          <input
            key={get("search")}
            name="search"
            type="search"
            aria-label="Search by title or crop"
            placeholder="Search by title or crop"
            defaultValue={get("search")}
            className="input join-item w-full"
          />
          <button type="submit" className="btn btn-primary join-item" aria-label="Search">
            <Search className="size-5" aria-hidden />
          </button>
        </form>
        <select aria-label="Category" className="select w-full" value={get("category")} onChange={(e) => go({ category: e.target.value })}>
          <option value="">All categories</option>
          {BATCH_CATEGORIES.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
        <select aria-label="District" className="select w-full" value={get("district")} onChange={(e) => go({ district: e.target.value })}>
          <option value="">All districts</option>
          {DISTRICTS.map((district) => (
            <option key={district}>{district}</option>
          ))}
        </select>
        <select aria-label="Sort by" className="select w-full" value={get("sort")} onChange={(e) => go({ sort: e.target.value })}>
          {SORTS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      {data && (
        <div className="mb-5 flex min-h-8 items-center justify-between gap-3">
          <p aria-live="polite">
            <strong>{data.total}</strong> {data.total === 1 ? "batch" : "batches"} open for pre-order
          </p>
          {hasFilters && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => go({ search: "", category: "", district: "" })}>
              <X className="size-4" aria-hidden /> Clear filters
            </button>
          )}
        </div>
      )}

      {error && !data ? (
        <ErrorState error={error} retry={() => void refetch()} />
      ) : data && data.batches.length === 0 ? (
        <EmptyState title="No harvest matches your search">
          <p>Try another crop or district, or clear the filters.</p>
        </EmptyState>
      ) : (
        <div className={`grid gap-6 transition-opacity md:grid-cols-2 lg:grid-cols-3 ${isPlaceholderData ? "opacity-50" : ""}`}>
          {isPending ? <CardSkeletons count={6} /> : data?.batches.map((batch, i) => <BatchCard key={batch._id} batch={batch} index={i} />)}
        </div>
      )}

      {data && data.totalPages > 1 && (
        <nav aria-label="Pages" className="mt-10 flex flex-wrap justify-center gap-2">
          <button type="button" className="btn" disabled={page <= 1} onClick={() => go({ page: String(page - 1) })}>
            Previous
          </button>
          {Array.from({ length: data.totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              aria-current={n === page ? "page" : undefined}
              className={`btn btn-square ${n === page ? "btn-primary" : ""}`}
              onClick={() => go({ page: String(n) })}
            >
              {n}
            </button>
          ))}
          <button type="button" className="btn" disabled={page >= data.totalPages} onClick={() => go({ page: String(page + 1) })}>
            Next
          </button>
        </nav>
      )}
    </>
  );
}
