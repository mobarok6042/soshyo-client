"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";
import { StatusBadge } from "@/components/badges";
import { DataTable, PageHeader, StatusFilter } from "@/components/dashboard-ui";
import { InvoiceButton } from "@/components/invoice-button";
import { Photo } from "@/components/photo";
import { ReviewDialog } from "@/components/review-dialog";
import { EmptyState, ErrorState, TableSkeleton } from "@/components/states";
import { api } from "@/lib/api";
import { formatDate, formatKg, formatMoney } from "@/lib/format";
import type { Order } from "@/lib/types";

export default function MyOrders() {
  const [status, setStatus] = useState("");
  const [reviewing, setReviewing] = useState<Order | null>(null);
  const { data: orders, error, refetch } = useQuery({
    queryKey: ["my-orders", status],
    queryFn: () => api<Order[]>(`/orders/my${status ? `?status=${status}` : ""}`),
  });
  return (
    <>
      <PageHeader title="My Orders">
        <StatusFilter label="Order status" value={status} onChange={setStatus} options={["confirmed", "dispatched", "delivered", "cancelled", "failed"]} />
      </PageHeader>
      {error && !orders ? (
        <ErrorState error={error} retry={() => void refetch()} />
      ) : !orders ? (
        <TableSkeleton />
      ) : orders.length === 0 ? (
        <EmptyState title={status ? "No orders with this status" : "You have not ordered yet"}>
          <Link href="/batches" className="btn btn-primary">Browse Harvests</Link>
        </EmptyState>
      ) : (
        <DataTable head={["Batch", "Farm", "Quantity", "Total", "Harvest date", "Order", "Payment", "Actions"]}>
          {orders.map((order) => (
            <tr key={order._id}>
              <td>
                <Link href={`/batches/${order.batchId}`} className="flex min-w-56 items-center gap-3 font-semibold hover:underline">
                  <span className="relative size-12 shrink-0 overflow-hidden rounded-field bg-base-200"><Photo src={order.image} alt="" /></span>
                  {order.batchTitle}
                </Link>
              </td>
              <td>{order.farmName}</td>
              <td className="whitespace-nowrap">{formatKg(order.quantityKg)}</td>
              <td className="whitespace-nowrap">{formatMoney(order.totalAmount)}</td>
              <td className="whitespace-nowrap">{formatDate(order.harvestDate)}</td>
              <td><StatusBadge status={order.status} /></td>
              <td><StatusBadge status={order.paymentStatus} /></td>
              <td>
                <div className="flex gap-2">
                  {order.paymentStatus === "paid" && <InvoiceButton order={order} />}
                  {order.status === "delivered" && (
                    <button type="button" className="btn btn-sm whitespace-nowrap" onClick={() => setReviewing(order)}>
                      {order.rating ? "Edit review" : "Review"}
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </DataTable>
      )}
      {reviewing && <ReviewDialog order={reviewing} onClose={() => setReviewing(null)} />}
    </>
  );
}
