"use client";

import { useQuery } from "@tanstack/react-query";
import { motion } from "motion/react";
import Link from "next/link";
import { api } from "@/lib/api";
import { MONTHS, seasonMonths } from "@/lib/season";
import type { Crop } from "@/lib/types";

export function SeasonCalendar() {
  const { data: crops, isPending } = useQuery({
    queryKey: ["crops"],
    queryFn: () => api<Crop[]>("/crops", { isPublic: true }),
  });
  if (!isPending && !crops?.length) return null;
  const now = new Date().getMonth();

  return (
    <section className="bg-neutral text-neutral-content">
      <div className="section">
        <h2 className="section-title">What grows when</h2>
        <p className="mb-8 mt-2 text-lg">Each crop&apos;s harvest months through the year. Pick one to see its open batches.</p>
        {isPending ? (
          <div className="h-80 animate-pulse rounded-box bg-white/10" />
        ) : (
          <div className="overflow-x-auto pb-2">
            <table className="w-full min-w-[44rem] border-separate border-spacing-x-1 border-spacing-y-1.5">
              <thead>
                <tr>
                  <th scope="col" className="text-left font-semibold">Crop</th>
                  {MONTHS.map((month, i) => (
                    <th key={month} scope="col" className={`w-12 rounded-field py-1 font-semibold ${i === now ? "bg-white text-neutral" : ""}`}>
                      <abbr title={i === now ? `${month}, this month` : month} className="no-underline">{month.slice(0, 3)}</abbr>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {crops?.map((crop, row) => {
                  const months = seasonMonths(crop.season);
                  return (
                    <tr key={crop._id}>
                      <th scope="row" className="whitespace-nowrap pr-4 text-left font-medium">
                        <Link href={`/batches?search=${encodeURIComponent(crop.name)}`} className="underline-offset-4 hover:underline">
                          {crop.name}
                        </Link>
                      </th>
                      {MONTHS.map((month, i) => (
                        <td key={month} className="p-0">
                          {months.includes(i) ? (
                            <motion.span
                              className="block h-8 rounded-field bg-secondary"
                              initial={{ scaleY: 0 }}
                              whileInView={{ scaleY: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: row * 0.04 + i * 0.02 }}
                            >
                              <span className="sr-only">Harvested in {month}</span>
                            </motion.span>
                          ) : (
                            <span className="block h-8 rounded-field bg-white/10" />
                          )}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
