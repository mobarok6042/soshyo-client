"use client";

import { useQuery } from "@tanstack/react-query";
import { Banknote, DoorOpen, Scale, Wheat } from "lucide-react";
import { PageHeader, StatCards } from "@/components/dashboard-ui";
import { ErrorState } from "@/components/states";
import { VerificationBanner } from "@/components/verification-banner";
import { api } from "@/lib/api";
import { formatKg, formatMoney } from "@/lib/format";

type Stats = { totalBatches: number; openBatches: number; soldKg: number; revenue: number };

export default function OperatorOverview() {
  const { data, error, refetch } = useQuery({ queryKey: ["operator-stats"], queryFn: () => api<Stats>("/operator/stats") });
  return (
    <>
      <VerificationBanner />
      <PageHeader title="Overview" />
      {error && !data ? (
        <ErrorState error={error} retry={() => void refetch()} />
      ) : (
        <StatCards
          items={[
            { label: "Total Batches", value: data && String(data.totalBatches), Icon: Wheat },
            { label: "Open Batches", value: data && String(data.openBatches), Icon: DoorOpen },
            { label: "Total Kg Sold", value: data && formatKg(data.soldKg), Icon: Scale },
            { label: "Total Revenue", value: data && formatMoney(data.revenue), Icon: Banknote },
          ]}
        />
      )}
    </>
  );
}
