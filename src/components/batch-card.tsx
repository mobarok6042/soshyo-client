"use client";

import { CalendarDays, MapPin, Tractor } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { closedReason, formatDate, formatKg, formatMoney } from "@/lib/format";
import type { Batch } from "@/lib/types";
import { Photo } from "./photo";
import { FarmScore } from "./rating";

export function BatchCard({ batch, index = 0 }: { batch: Batch; index?: number }) {
  const closed = closedReason(batch);
  return (
    <motion.article
      className="flex h-full flex-col overflow-hidden rounded-box group border border-base-300 bg-base-100 transition-[box-shadow,border-color] duration-300 hover:border-primary/40 hover:shadow-xl"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut", delay: (index % 3) * 0.08 }}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-base-200">
        <Photo src={batch.image} alt={batch.cropName} className={`transition-transform duration-700 ease-out group-hover:scale-105 ${closed ? "grayscale" : ""}`} />
        <span className="absolute left-3 top-3 rounded-selector bg-base-100/90 px-2.5 py-1 text-sm font-semibold text-base-content backdrop-blur-sm">
          {batch.cropName}
        </span>
        {batch.availableKg === 0 && (
          <span className="absolute right-3 top-3 rounded-selector bg-error px-2.5 py-1 text-sm font-semibold text-error-content">
            Sold Out
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <h3 className="line-clamp-2 min-h-[2.3em] text-2xl font-medium">{batch.title}</h3>
        <ul className="space-y-1.5 text-[0.95rem]">
          <li className="flex items-center gap-2">
            <Tractor className="size-4 shrink-0 text-primary" aria-hidden />
            <span className="truncate">{batch.farmName}</span>
            <FarmScore rating={batch.farmRating} />
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="size-4 shrink-0 text-primary" aria-hidden /> {batch.district}
          </li>
          <li className="flex items-center gap-2">
            <CalendarDays className="size-4 shrink-0 text-primary" aria-hidden /> Harvest {formatDate(batch.harvestDate)}
          </li>
        </ul>
        <div className="mt-auto flex items-end justify-between border-t border-base-300 pt-4">
          <p>
            <span className="font-display text-3xl font-medium">{formatMoney(batch.pricePerKg)}</span> / kg
          </p>
          <p className="text-sm">{formatKg(batch.availableKg)} left</p>
        </div>
        <Link href={`/batches/${batch._id}`} className="btn btn-outline btn-primary w-full">
          View Details
        </Link>
      </div>
    </motion.article>
  );
}
