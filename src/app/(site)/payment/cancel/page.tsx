import type { Metadata } from "next";
import { Suspense } from "react";
import { PaymentStopped } from "@/components/payment-stopped";
import { RoleGate } from "@/components/role-gate";
import { PageLoader } from "@/components/states";

export const metadata: Metadata = { title: "Payment cancelled" };

export default function PaymentCancelledPage() {
  return (
    <div className="flex flex-1 flex-col bg-base-200">
      <div className="section">
        <RoleGate role="user">
          <Suspense fallback={<PageLoader />}>
            <PaymentStopped title="Payment cancelled" />
          </Suspense>
        </RoleGate>
      </div>
    </div>
  );
}
