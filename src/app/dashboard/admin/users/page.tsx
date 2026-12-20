"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { StatusBadge } from "@/components/badges";
import { DataTable, PageHeader, StatusFilter } from "@/components/dashboard-ui";
import { Avatar } from "@/components/photo";
import { EmptyState, ErrorState, TableSkeleton } from "@/components/states";
import { api, errorMessage } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { ROLE_LABELS } from "@/lib/navigation";
import type { Account } from "@/lib/types";

export default function ManageUsers() {
  const queryClient = useQueryClient();
  const [role, setRole] = useState("");
  const { data: users, error, refetch } = useQuery({
    queryKey: ["admin-users", role],
    queryFn: () => api<Account[]>(`/admin/users${role ? `?role=${role}` : ""}`),
  });
  const verify = useMutation({
    mutationFn: (user: Account) => api(`/admin/users/${user._id}/verify`, { method: "PATCH", body: { isVerified: !user.isVerified } }),
    onSuccess: (_data, user) => toast.success(`${user.farmName ?? user.name} is ${user.isVerified ? "no longer verified" : "verified"}`),
    onError: (err) => toast.error(errorMessage(err)),
    onSettled: () => void queryClient.invalidateQueries(),
  });

  return (
    <>
      <PageHeader title="Manage Users">
        <StatusFilter label="Role" value={role} onChange={setRole} options={["user", "operator", "admin"]} />
      </PageHeader>
      {error && !users ? (
        <ErrorState error={error} retry={() => void refetch()} />
      ) : !users ? (
        <TableSkeleton />
      ) : users.length === 0 ? (
        <EmptyState title="No users with this role" />
      ) : (
        <DataTable head={["Name", "Email", "Role", "District", "Joined", "Verification"]}>
          {users.map((user) => (
            <tr key={user._id}>
              <td>
                <div className="flex min-w-48 items-center gap-3">
                  <Avatar name={user.name} image={user.image} />
                  <span><span className="block font-semibold">{user.name}</span>{user.farmName}</span>
                </div>
              </td>
              <td>{user.email}</td>
              <td>{ROLE_LABELS[user.role]}</td>
              <td>{user.district ?? "Not set"}</td>
              <td className="whitespace-nowrap">{formatDate(user.createdAt)}</td>
              <td>
                {user.role === "operator" ? (
                  <div className="flex items-center gap-3">
                    <StatusBadge status={user.isVerified ? "verified" : "waiting"} />
                    <button type="button" className={`btn btn-sm ${user.isVerified ? "" : "btn-primary"}`} disabled={verify.isPending} onClick={() => verify.mutate(user)}>
                      {user.isVerified ? "Unverify" : "Verify"}
                    </button>
                  </div>
                ) : (
                  "Not needed"
                )}
              </td>
            </tr>
          ))}
        </DataTable>
      )}
    </>
  );
}
