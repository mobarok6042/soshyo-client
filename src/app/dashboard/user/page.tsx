"use client";

import { useQuery } from "@tanstack/react-query";
import { Banknote, Scale, ShoppingBasket, Truck } from "lucide-react";
import Link from "next/link";
import { PageHeader, StatCards } from "@/components/dashboard-ui";
import { ErrorState } from "@/components/states";
import { api } from "@/lib/api";
import { formatKg, formatMoney } from "@/lib/format";

type Stats = { totalOrders: number; activeOrders: number; totalKg: number; totalSpent: number };

export default function UserOverview() {
  const { data, error, refetch } = useQuery({ queryKey: ["buyer-stats"], queryFn: () => api<Stats>("/buyer/stats") });
  return (
    <>
      <PageHeader title="Overview">
        <Link href="/batches" className="btn btn-primary">Browse Harvests</Link>
      </PageHeader>
      {error && !data ? (
        <ErrorState error={error} retry={() => void refetch()} />
      ) : (
        <StatCards
          items={[
            { label: "Total Orders", value: data && String(data.totalOrders), Icon: ShoppingBasket },
            { label: "Active Orders", value: data && String(data.activeOrders), note: "Confirmed or dispatched", Icon: Truck },
            { label: "Total Kg Purchased", value: data && formatKg(data.totalKg), Icon: Scale },
            { label: "Total Spent", value: data && formatMoney(data.totalSpent), Icon: Banknote },
          ]}
        />
      )}
    </>
  );
}
