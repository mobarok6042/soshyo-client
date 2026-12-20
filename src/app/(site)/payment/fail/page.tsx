import type { Metadata } from "next";
import { Suspense } from "react";
import { PaymentStopped } from "@/components/payment-stopped";
import { RoleGate } from "@/components/role-gate";
import { PageLoader } from "@/components/states";

export const metadata: Metadata = { title: "Payment failed" };

export default function PaymentFailedPage() {
  return (
    <div className="flex flex-1 flex-col bg-base-200">
      <div className="section">
        <RoleGate role="user">
          <Suspense fallback={<PageLoader />}>
            <PaymentStopped title="Payment failed" />
          </Suspense>
        </RoleGate>
      </div>
    </div>
  );
}
