"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { StatusBadge } from "@/components/badges";
import { DataTable, PageHeader, StatusFilter } from "@/components/dashboard-ui";
import { EmptyState, ErrorState, TableSkeleton } from "@/components/states";
import { api } from "@/lib/api";
import { formatDate, formatMoney } from "@/lib/format";
import type { Payment } from "@/lib/types";

export default function Transactions() {
  const [status, setStatus] = useState("");
  const { data, error, refetch } = useQuery({
    queryKey: ["admin-payments", status],
    queryFn: () => api<{ payments: Payment[]; validRevenue: number }>(`/admin/payments${status ? `?status=${status}` : ""}`),
  });
  return (
    <>
      <PageHeader title="Transactions">
        <StatusFilter label="Payment status" value={status} onChange={setStatus} options={["VALID", "FAILED", "CANCELLED"]} />
      </PageHeader>
      {error && !data ? (
        <ErrorState error={error} retry={() => void refetch()} />
      ) : !data ? (
        <TableSkeleton />
      ) : (
        <>
          <p className="mb-5 text-lg">
            Total valid revenue: <strong className="font-display text-2xl">{formatMoney(data.validRevenue)}</strong>
          </p>
          {data.payments.length === 0 ? (
            <EmptyState title="No transactions with this status" />
          ) : (
            <DataTable head={["Transaction ID", "Buyer", "Operator", "Crop", "Amount", "Method", "Status", "Date"]}>
              {data.payments.map((payment) => (
                <tr key={payment._id}>
                  <td className="font-mono text-sm">{payment.tranId}</td>
                  <td>{payment.buyerEmail}</td>
                  <td>{payment.operatorEmail}</td>
                  <td className="whitespace-nowrap">{payment.cropName}</td>
                  <td className="whitespace-nowrap">{formatMoney(payment.amount)}</td>
                  <td>{payment.cardType ?? "Not paid"}</td>
                  <td><StatusBadge status={payment.status} /></td>
                  <td className="whitespace-nowrap">{formatDate(payment.createdAt)}</td>
                </tr>
              ))}
            </DataTable>
          )}
        </>
      )}
    </>
  );
}
