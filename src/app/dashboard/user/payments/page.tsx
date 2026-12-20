"use client";

import { useQuery } from "@tanstack/react-query";
import { StatusBadge } from "@/components/badges";
import { DataTable, PageHeader } from "@/components/dashboard-ui";
import { EmptyState, ErrorState, TableSkeleton } from "@/components/states";
import { api } from "@/lib/api";
import { formatDate, formatMoney } from "@/lib/format";
import type { Payment } from "@/lib/types";

export default function PaymentHistory() {
  const { data, error, refetch } = useQuery({ queryKey: ["my-payments"], queryFn: () => api<Payment[]>("/payments/my") });
  return (
    <>
      <PageHeader title="Payment History" />
      {error && !data ? (
        <ErrorState error={error} retry={() => void refetch()} />
      ) : !data ? (
        <TableSkeleton />
      ) : data.length === 0 ? (
        <EmptyState title="No payments yet" />
      ) : (
        <DataTable head={["Crop", "Amount", "Transaction ID", "Method", "Status", "Date"]}>
          {data.map((payment) => (
            <tr key={payment._id}>
              <td className="font-semibold">{payment.cropName}</td>
              <td className="whitespace-nowrap">{formatMoney(payment.amount)}</td>
              <td className="font-mono text-sm">{payment.tranId}</td>
              <td>{payment.cardType ?? "Not paid"}</td>
              <td><StatusBadge status={payment.status} /></td>
              <td className="whitespace-nowrap">{formatDate(payment.createdAt)}</td>
            </tr>
          ))}
        </DataTable>
      )}
    </>
  );
}
