"use client";

import { useQuery } from "@tanstack/react-query";
import { Banknote, Tractor, Users, Wheat } from "lucide-react";
import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PageHeader, StatCards } from "@/components/dashboard-ui";
import { EmptyState, ErrorState } from "@/components/states";
import { api } from "@/lib/api";
import { formatMoney } from "@/lib/format";

type Stats = {
  totalUsers: number;
  totalOperators: number;
  waitingOperators: number;
  totalBatches: number;
  revenue: number;
  revenueByCategory: { category: string; revenue: number }[];
};

export default function AdminOverview() {
  const { data, error, refetch } = useQuery({ queryKey: ["admin-stats"], queryFn: () => api<Stats>("/admin/stats") });
  if (error && !data) return <ErrorState error={error} retry={() => void refetch()} />;
  return (
    <>
      <PageHeader title="Overview" />
      <StatCards
        items={[
          { label: "Total Users", value: data && String(data.totalUsers), note: "Buyer accounts", Icon: Users },
          { label: "Total Operators", value: data && String(data.totalOperators), note: data && `${data.waitingOperators} waiting for verification`, Icon: Tractor },
          { label: "Total Batches", value: data && String(data.totalBatches), Icon: Wheat },
          { label: "Total Revenue", value: data && formatMoney(data.revenue), note: "All valid payments", Icon: Banknote },
        ]}
      />
      <section className="mt-6 rounded-box border border-base-300 bg-base-100 p-5">
        <h2 className="mb-4 text-xl font-medium">Revenue by crop category</h2>
        {!data ? (
          <div className="skeleton h-72 w-full" />
        ) : data.revenueByCategory.length === 0 ? (
          <EmptyState title="No payments yet" />
        ) : (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.revenueByCategory} layout="vertical" margin={{ left: 8, right: 80 }}>
                <CartesianGrid horizontal={false} stroke="var(--color-base-300)" />
                <XAxis type="number" tickFormatter={formatMoney} stroke="var(--color-base-content)" tickLine={false} axisLine={false} tickCount={4} />
                <YAxis type="category" dataKey="category" width={110} stroke="var(--color-base-content)" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--color-base-100)", borderColor: "var(--color-base-300)", borderRadius: "var(--radius-field)" }} itemStyle={{ color: "var(--color-base-content)" }} cursor={{ fill: "var(--color-base-200)" }} formatter={(value) => [formatMoney(Number(value)), "Revenue"]} />
                <Bar dataKey="revenue" fill="var(--color-primary)" radius={[0, 4, 4, 0]} maxBarSize={32}>
                  <LabelList dataKey="revenue" position="right" formatter={(value) => formatMoney(Number(value))} fill="var(--color-base-content)" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>
    </>
  );
}
