import type { Metadata } from "next";
import { Suspense } from "react";
import { PaymentSuccess } from "@/components/payment-success";
import { RoleGate } from "@/components/role-gate";
import { PageLoader } from "@/components/states";

export const metadata: Metadata = { title: "Payment successful" };

export default function PaymentSuccessPage() {
  return (
    <div className="flex flex-1 flex-col bg-base-200">
      <div className="section">
        <RoleGate role="user">
          <Suspense fallback={<PageLoader />}>
            <PaymentSuccess />
          </Suspense>
        </RoleGate>
      </div>
    </div>
  );
}
