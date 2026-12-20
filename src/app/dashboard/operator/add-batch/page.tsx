"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { BatchForm } from "@/components/batch-form";
import { PageHeader } from "@/components/dashboard-ui";
import { EmptyState } from "@/components/states";
import { VerificationBanner } from "@/components/verification-banner";
import { useSession } from "@/lib/auth-client";

export default function AddBatch() {
  const { data } = useSession();
  const router = useRouter();
  const queryClient = useQueryClient();

  function handleSaved() {
    void queryClient.invalidateQueries();
    router.push("/dashboard/operator/my-batches");
  }

  return (
    <>
      <VerificationBanner />
      <PageHeader title="Add a Batch" />
      {data?.user.isVerified ? (
        <div className="max-w-4xl rounded-box border border-base-300 bg-base-100 p-5 sm:p-8">
          <BatchForm onSaved={handleSaved} />
        </div>
      ) : (
        <EmptyState title="Adding batches is locked">
          <p>It opens as soon as an admin has verified your farm.</p>
        </EmptyState>
      )}
    </>
  );
}
