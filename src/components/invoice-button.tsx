"use client";

import { Download } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { downloadInvoice } from "@/lib/invoice";
import type { Order } from "@/lib/types";

export function InvoiceButton({ order, className = "btn-sm" }: { order: Order; className?: string }) {
  const [isPending, setPending] = useState(false);

  async function handleClick() {
    setPending(true);
    try {
      await downloadInvoice(order);
      toast.success("Invoice downloaded");
    } catch {
      toast.error("The invoice could not be created. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <button type="button" className={`btn ${className}`} onClick={handleClick} disabled={isPending}>
      {isPending ? <span className="loading loading-spinner loading-xs" /> : <Download className="size-4" aria-hidden />} Invoice
    </button>
  );
}
