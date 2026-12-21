"use client";

import { CircleX } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";

export function PaymentStopped({ title }: { title: string }) {
  const params = useSearchParams();
  const batch = params.get("batch");
  const isUnconfirmed = params.get("reason") === "unconfirmed";

  useEffect(() => {
    toast.error(isUnconfirmed ? "Payment not confirmed" : title, { id: "payment" });
  }, [isUnconfirmed, title]);

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-4 rounded-box border border-base-300 bg-base-100 p-8 text-center">
      <CircleX className="size-12 text-error" aria-hidden />
      <h1 className="text-4xl font-medium">{isUnconfirmed ? "We could not confirm this payment" : title}</h1>
      <p className="text-lg">
        {isUnconfirmed
          ? "Check My Orders before you pay again. If money left your account, contact us with the transaction ID below."
          : "Nothing was charged, and the order was not placed."}
      </p>
      {isUnconfirmed && params.get("tran_id") && <p className="break-all font-semibold">{params.get("tran_id")}</p>}
      <div className="flex flex-wrap justify-center gap-3">
        {isUnconfirmed ? (
          <Link href="/dashboard/user/orders" className="btn btn-primary">My Orders</Link>
        ) : (
          <Link href={batch ? `/batches/${encodeURIComponent(batch)}` : "/batches"} className="btn btn-primary">
            {batch ? "Back to the batch" : "Browse harvests"}
          </Link>
        )}
      </div>
    </div>
  );
}
