"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CircleCheck, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { formatDate, formatKg, formatMoney } from "@/lib/format";
import type { Order } from "@/lib/types";
import { InvoiceButton } from "./invoice-button";
import { EmptyState, ErrorState, PageLoader } from "./states";

export function PaymentSuccess() {
  const tranId = useSearchParams().get("tran_id");
  const queryClient = useQueryClient();
  const { data: order, error, refetch } = useQuery({
    queryKey: ["order", tranId],
    queryFn: () => api<Order>(`/orders/my/${encodeURIComponent(tranId!)}`),
    enabled: !!tranId,
  });

  useEffect(() => {
    // The kg left has changed, so the lists must be read again.
    void queryClient.invalidateQueries({ queryKey: ["batches"] });
  }, [queryClient]);

  const paymentStatus = order?.paymentStatus;
  useEffect(() => {
    // The fixed id stops a second toast when the page renders again.
    if (paymentStatus === "paid") toast.success("Payment confirmed", { id: "payment" });
    if (paymentStatus === "refund_pending") toast.error("Sold out, refund pending", { id: "payment" });
  }, [paymentStatus]);

  if (!tranId) {
    return (
      <EmptyState title="No payment to show">
        <Link href="/dashboard/user/orders" className="btn btn-primary">My Orders</Link>
      </EmptyState>
    );
  }
  if (error) return <ErrorState error={error} retry={() => void refetch()} />;
  if (!order) return <PageLoader />;

  const isRefund = order.paymentStatus === "refund_pending";
  const isPaid = order.paymentStatus === "paid";
  const rows = [
    ["Batch", order.batchTitle],
    ["Farm", order.farmName],
    ["Quantity", formatKg(order.quantityKg)],
    ["Harvest date", formatDate(order.harvestDate)],
    ["Amount", formatMoney(order.totalAmount)],
    ["Transaction ID", order.tranId],
  ];

  return (
    <div className="mx-auto w-full max-w-xl rounded-box border border-base-300 bg-base-100 p-6 sm:p-8">
      {isRefund ? (
        <RotateCcw className="size-12 text-error" aria-hidden />
      ) : (
        <CircleCheck className="size-12 text-success" aria-hidden />
      )}
      <h1 className="mt-4 text-4xl font-medium">
        {isRefund ? "Sold out, refund pending" : isPaid ? "Your harvest is reserved" : "Payment is being checked"}
      </h1>
      <p className="mt-2 text-lg">
        {isRefund
          ? "This order was cancelled because the harvest was no longer available. Your full payment will be refunded."
          : isPaid
            ? "The payment is complete. The farm delivers after the harvest date."
            : "We have not received the confirmation yet. Check My Orders in a minute."}
      </p>
      <dl className="my-6 divide-y divide-dashed divide-base-300 border-y border-dashed border-base-300">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-6 py-2.5">
            <dt className="shrink-0">{label}</dt>
            <dd className="break-all text-right font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-3">
        <Link href="/dashboard/user/orders" className="btn btn-primary w-full">
          My Orders
        </Link>
        {isPaid && <InvoiceButton order={order} className="w-full" />}
      </div>
    </div>
  );
}
