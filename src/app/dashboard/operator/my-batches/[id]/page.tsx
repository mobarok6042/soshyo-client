"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Banknote, PackageOpen, Scale, ShoppingBasket } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { StatusBadge } from "@/components/badges";
import { DataTable, PageHeader, StatCards } from "@/components/dashboard-ui";
import { EmptyState, ErrorState, TableSkeleton } from "@/components/states";
import { api } from "@/lib/api";
import { formatKg, formatMoney } from "@/lib/format";
import type { Batch, Order } from "@/lib/types";

type BatchOrders = { batch: Batch; orders: Order[]; summary: { totalOrders: number; soldKg: number; leftKg: number; revenue: number } };

export default function BatchOrdersPage() {
  const { id } = useParams<{ id: string }>();
  const { data, error, refetch } = useQuery({
    queryKey: ["batch-orders", id],
    queryFn: () => api<BatchOrders>(`/batches/${encodeURIComponent(id)}/orders`),
  });
  const summary = data?.summary;
  return (
    <>
      <Link href="/dashboard/operator/my-batches" className="mb-4 inline-flex items-center gap-2 font-medium hover:underline">
        <ArrowLeft className="size-4" aria-hidden /> My Batches
      </Link>
      {error && !data ? (
        <ErrorState error={error} retry={() => void refetch()} />
      ) : (
        <>
          <PageHeader title={data?.batch.title ?? "Batch orders"}>{data && <StatusBadge status={data.batch.status} />}</PageHeader>
          <StatCards
            items={[
              { label: "Total Orders", value: summary && String(summary.totalOrders), Icon: ShoppingBasket },
              { label: "Total Kg Sold", value: summary && formatKg(summary.soldKg), Icon: Scale },
              { label: "Kg Left", value: summary && formatKg(summary.leftKg), Icon: PackageOpen },
              { label: "Revenue", value: summary && formatMoney(summary.revenue), Icon: Banknote },
            ]}
          />
          <h2 className="mb-4 mt-8 text-2xl font-semibold">Buyers</h2>
          {!data ? (
            <TableSkeleton />
          ) : data.orders.length === 0 ? (
            <EmptyState title="No paid orders yet" />
          ) : (
            <DataTable head={["Buyer", "Phone", "Deliver to", "Quantity", "Amount", "Order", "Payment"]}>
              {data.orders.map((order) => (
                <tr key={order._id}>
                  <td className="font-semibold">{order.buyerName}</td>
                  <td className="whitespace-nowrap">{order.buyerPhone}</td>
                  <td className="min-w-48"><span className="block font-medium">{order.deliveryDistrict}</span>{order.deliveryAddress}</td>
                  <td className="whitespace-nowrap">{formatKg(order.quantityKg)}</td>
                  <td className="whitespace-nowrap">{formatMoney(order.totalAmount)}</td>
                  <td><StatusBadge status={order.status} /></td>
                  <td><StatusBadge status={order.paymentStatus} /></td>
                </tr>
              ))}
            </DataTable>
          )}
        </>
      )}
    </>
  );
}
