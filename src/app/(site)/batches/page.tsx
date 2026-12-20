import type { Metadata } from "next";
import { Suspense } from "react";
import { BatchBrowser } from "@/components/batch-browser";
import { PageLoader } from "@/components/states";

export const metadata: Metadata = { title: "Harvest Batches" };

export default function BatchesPage() {
  return (
    <div className="section">
      <h1 className="section-title">Harvest Batches</h1>
      <p className="mb-8 mt-2 text-lg">Choose a harvest that is still in the field and reserve your share.</p>
      <Suspense fallback={<PageLoader />}>
        <BatchBrowser />
      </Suspense>
    </div>
  );
}
