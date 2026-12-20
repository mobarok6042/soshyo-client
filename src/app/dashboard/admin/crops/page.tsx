"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { StatusBadge } from "@/components/badges";
import { ConfirmDialog, Modal } from "@/components/confirm-dialog";
import { CropForm } from "@/components/crop-form";
import { DataTable, PageHeader } from "@/components/dashboard-ui";
import { Photo } from "@/components/photo";
import { EmptyState, ErrorState, TableSkeleton } from "@/components/states";
import { api, errorMessage } from "@/lib/api";
import type { Crop } from "@/lib/types";

export default function ManageCrops() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<Crop | "new" | null>(null);
  const [deleting, setDeleting] = useState<Crop | null>(null);
  const { data: crops, error, refetch } = useQuery({ queryKey: ["admin-crops"], queryFn: () => api<Crop[]>("/admin/crops") });
  const refresh = () => void queryClient.invalidateQueries();

  const toggle = useMutation({
    mutationFn: (crop: Crop) => api(`/crops/${crop._id}`, { method: "PATCH", body: { isActive: !crop.isActive } }),
    onSuccess: (_data, crop) => toast.success(`${crop.name} is now ${crop.isActive ? "inactive" : "active"}`),
    onError: (err) => toast.error(errorMessage(err)),
    onSettled: refresh,
  });
  const remove = useMutation({
    mutationFn: (crop: Crop) => api(`/crops/${crop._id}`, { method: "DELETE" }),
    onSuccess: () => toast.success("Crop deleted"),
    onError: (err) => toast.error(errorMessage(err)),
    onSettled: () => {
      setDeleting(null);
      refresh();
    },
  });

  return (
    <>
      <PageHeader title="Manage Crops">
        <button type="button" className="btn btn-primary" onClick={() => setEditing("new")}>Add a crop</button>
      </PageHeader>
      {error && !crops ? (
        <ErrorState error={error} retry={() => void refetch()} />
      ) : !crops ? (
        <TableSkeleton />
      ) : crops.length === 0 ? (
        <EmptyState title="No crops yet"><p>Operators need at least one crop before they can add a batch.</p></EmptyState>
      ) : (
        <DataTable head={["Crop", "Category", "Season", "Status", "Actions"]}>
          {crops.map((crop) => (
            <tr key={crop._id}>
              <td>
                <div className="flex min-w-44 items-center gap-3 font-semibold">
                  <span className="relative size-12 shrink-0 overflow-hidden rounded-field bg-base-200"><Photo src={crop.image} alt="" /></span>
                  {crop.name}
                </div>
              </td>
              <td className="whitespace-nowrap">{crop.category}</td>
              <td className="whitespace-nowrap">{crop.season}</td>
              <td><StatusBadge status={crop.isActive ? "active" : "inactive"} /></td>
              <td>
                <div className="flex gap-2">
                  <button type="button" className="btn btn-sm" onClick={() => setEditing(crop)}>Edit</button>
                  <button type="button" className="btn btn-sm" disabled={toggle.isPending} onClick={() => toggle.mutate(crop)}>
                    {crop.isActive ? "Deactivate" : "Activate"}
                  </button>
                  <button type="button" className="btn btn-error btn-sm" onClick={() => setDeleting(crop)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </DataTable>
      )}
      {editing && (
        <Modal title={editing === "new" ? "Add a crop" : `Edit ${editing.name}`} onClose={() => setEditing(null)}>
          <CropForm
            crop={editing === "new" ? undefined : editing}
            onSaved={() => {
              setEditing(null);
              refresh();
            }}
          />
        </Modal>
      )}
      {deleting && (
        <ConfirmDialog
          title={`Delete ${deleting.name}?`}
          message="It is removed for good. A crop that is used by a batch cannot be deleted, only deactivated."
          action="Delete crop"
          isPending={remove.isPending}
          onConfirm={() => remove.mutate(deleting)}
          onClose={() => setDeleting(null)}
        />
      )}
    </>
  );
}
