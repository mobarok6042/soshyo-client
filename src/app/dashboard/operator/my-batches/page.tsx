"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { StatusBadge } from "@/components/badges";
import { BatchForm } from "@/components/batch-form";
import { ConfirmDialog, Modal } from "@/components/confirm-dialog";
import { DataTable, PageHeader } from "@/components/dashboard-ui";
import { Photo } from "@/components/photo";
import { EmptyState, ErrorState, TableSkeleton } from "@/components/states";
import { VerificationBanner } from "@/components/verification-banner";
import { api, errorMessage } from "@/lib/api";
import { formatDate, formatMoney } from "@/lib/format";
import type { Batch, BatchStatus } from "@/lib/types";

type Action = "edit" | "delete" | "cancel" | "dispatch" | "deliver";

const CONFIRM: Record<Exclude<Action, "edit">, { title: string; message: string; action: string; done: string; status?: BatchStatus }> = {
  delete: { title: "Delete this batch?", message: "It is removed for good. This only works while nobody has bought from it.", action: "Delete batch", done: "Batch deleted" },
  cancel: { title: "Cancel this batch?", message: "Every paid order in it is cancelled and becomes Refund Pending. This cannot be undone.", action: "Cancel batch", done: "Batch cancelled", status: "cancelled" },
  dispatch: { title: "Mark as dispatched?", message: "The batch closes for new orders, and its confirmed orders become dispatched.", action: "Mark Dispatched", done: "Batch dispatched", status: "dispatched" },
  deliver: { title: "Mark as delivered?", message: "All dispatched orders of this batch become delivered. This is the last step.", action: "Mark Delivered", done: "Batch delivered", status: "delivered" },
};

export default function MyBatches() {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState<{ batch: Batch; action: Action } | null>(null);
  const { data: batches, error, refetch } = useQuery({ queryKey: ["operator-batches"], queryFn: () => api<Batch[]>("/operator/batches") });

  const run = useMutation({
    mutationFn: ({ batch, action }: { batch: Batch; action: Exclude<Action, "edit"> }) => {
      const { status } = CONFIRM[action];
      return status
        ? api(`/batches/${batch._id}/status`, { method: "PATCH", body: { status } })
        : api(`/batches/${batch._id}`, { method: "DELETE" });
    },
    onSuccess: (_data, { action }) => toast.success(CONFIRM[action].done),
    onError: (err) => toast.error(errorMessage(err)),
    onSettled: () => {
      setOpen(null);
      void queryClient.invalidateQueries();
    },
  });

  return (
    <>
      <VerificationBanner />
      <PageHeader title="My Batches">
        <Link href="/dashboard/operator/add-batch" className="btn btn-primary">Add a Batch</Link>
      </PageHeader>
      {error && !batches ? (
        <ErrorState error={error} retry={() => void refetch()} />
      ) : !batches ? (
        <TableSkeleton />
      ) : batches.length === 0 ? (
        <EmptyState title="You have no batches yet" />
      ) : (
        <DataTable head={["Batch", "Harvest date", "Sold / total", "Price per kg", "Status", "Actions"]}>
          {batches.map((batch) => {
            const sold = batch.totalKg - batch.availableKg;
            const act = (action: Action) => () => setOpen({ batch, action });
            return (
              <tr key={batch._id}>
                <td>
                  <div className="flex min-w-56 items-center gap-3">
                    <span className="relative size-12 shrink-0 overflow-hidden rounded-field bg-base-200"><Photo src={batch.image} alt="" /></span>
                    <span><span className="block font-semibold">{batch.title}</span>{batch.cropName}</span>
                  </div>
                </td>
                <td className="whitespace-nowrap">{formatDate(batch.harvestDate)}</td>
                <td className="whitespace-nowrap">{sold} / {batch.totalKg} kg</td>
                <td className="whitespace-nowrap">{formatMoney(batch.pricePerKg)}</td>
                <td><StatusBadge status={batch.status} /></td>
                <td>
                  <div className="flex min-w-64 flex-wrap gap-2">
                    <Link href={`/dashboard/operator/my-batches/${batch._id}`} className="btn btn-sm">View Orders</Link>
                    {batch.status === "open" && (
                      <>
                        <button type="button" className="btn btn-sm" onClick={act("edit")}>Edit</button>
                        <button type="button" className="btn btn-primary btn-sm" onClick={act("dispatch")}>Mark Dispatched</button>
                        <button type="button" className="btn btn-outline btn-error btn-sm" onClick={act("cancel")}>Cancel Batch</button>
                      </>
                    )}
                    {batch.status === "dispatched" && (
                      <button type="button" className="btn btn-primary btn-sm" onClick={act("deliver")}>Mark Delivered</button>
                    )}
                    {sold === 0 && (
                      <button type="button" className="btn btn-error btn-sm" onClick={act("delete")}>Delete</button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </DataTable>
      )}
      {open?.action === "edit" && (
        <Modal title="Edit batch" wide onClose={() => setOpen(null)}>
          <BatchForm
            batch={open.batch}
            onSaved={() => {
              setOpen(null);
              void queryClient.invalidateQueries();
            }}
          />
        </Modal>
      )}
      {open && open.action !== "edit" && (
        <ConfirmDialog
          {...CONFIRM[open.action]}
          isPending={run.isPending}
          onClose={() => setOpen(null)}
          onConfirm={() => open.action !== "edit" && run.mutate({ batch: open.batch, action: open.action })}
        />
      )}
    </>
  );
}
