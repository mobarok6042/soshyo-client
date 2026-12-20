"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { StatusBadge } from "@/components/badges";
import { DataTable, PageHeader, StatusFilter } from "@/components/dashboard-ui";
import { EmptyState, ErrorState, TableSkeleton } from "@/components/states";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { Batch } from "@/lib/types";

export default function AllBatches() {
  const [status, setStatus] = useState("");
  const { data: batches, error, refetch } = useQuery({
    queryKey: ["admin-batches", status],
    queryFn: () => api<Batch[]>(`/admin/batches${status ? `?status=${status}` : ""}`),
  });
  return (
    <>
      <PageHeader title="All Batches">
        <StatusFilter label="Batch status" value={status} onChange={setStatus} options={["open", "dispatched", "delivered", "cancelled"]} />
      </PageHeader>
      {error && !batches ? (
        <ErrorState error={error} retry={() => void refetch()} />
      ) : !batches ? (
        <TableSkeleton />
      ) : batches.length === 0 ? (
        <EmptyState title="No batches with this status" />
      ) : (
        <DataTable head={["Batch", "Operator", "Crop", "Harvest date", "Sold / total", "Status"]}>
          {batches.map((batch) => (
            <tr key={batch._id}>
              <td className="min-w-52 font-semibold">{batch.title}</td>
              <td><span className="block font-medium">{batch.farmName}</span>{batch.operatorName}</td>
              <td>{batch.cropName}</td>
              <td className="whitespace-nowrap">{formatDate(batch.harvestDate)}</td>
              <td className="whitespace-nowrap">{batch.totalKg - batch.availableKg} / {batch.totalKg} kg</td>
              <td><StatusBadge status={batch.status} /></td>
            </tr>
          ))}
        </DataTable>
      )}
    </>
  );
}
