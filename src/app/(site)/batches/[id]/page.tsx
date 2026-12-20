import type { Metadata } from "next";
import { BatchDetails } from "@/components/batch-details";

export const metadata: Metadata = { title: "Batch Details" };

export default async function BatchPage({ params }: PageProps<"/batches/[id]">) {
  const { id } = await params;
  return <BatchDetails id={id} />;
}
