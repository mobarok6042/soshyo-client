"use client";

import { useQuery } from "@tanstack/react-query";
import { motion } from "motion/react";
import Link from "next/link";
import { api } from "@/lib/api";
import { formatDate, formatKg, formatMoney, isPast } from "@/lib/format";
import { PHOTOS } from "@/lib/photos";
import type { BatchPage } from "@/lib/types";
import { Photo } from "./photo";

export function HomeHero() {
  const { data } = useQuery({
    queryKey: ["batches", "soonest"],
    queryFn: () => api<BatchPage>("/batches?sort=harvest-soon&inStock=true&limit=12", { isPublic: true }),
  });
  const next = data?.batches.find((batch) => !isPast(batch.harvestDate));

  return (
    <section className="relative isolate flex min-h-[38rem] items-center overflow-hidden bg-neutral text-white lg:min-h-[44rem]">
      <motion.div className="absolute inset-0 -z-10" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: "easeOut" }}>
        <Photo src={PHOTOS.hero.src} alt="" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral/95 via-neutral/65 to-neutral/10" />
      </motion.div>
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[3fr_2fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-5xl font-medium sm:text-6xl lg:text-7xl">Pre-order this season&apos;s harvest, straight from the farmer</h1>
          <p className="mt-6 max-w-xl text-lg text-white/90 sm:text-xl">
            Reserve mangoes, rice, honey and fish by the kilo while they are still growing. The farmer is paid a fair price, and you know whose field it came from.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/batches" className="btn btn-secondary btn-lg">
              Browse Harvests
            </Link>
            <Link href="/register?type=operator" className="btn btn-lg border-white/60 bg-transparent text-white shadow-none hover:bg-white/15">
              Sell Your Harvest
            </Link>
          </div>
        </motion.div>
        {next && (
          <motion.div
            className="justify-self-center lg:justify-self-end"
            initial={{ opacity: 0, rotate: -9, y: -30 }}
            animate={{ opacity: 1, rotate: -2, y: 0 }}
            transition={{ type: "spring", stiffness: 90, damping: 10, delay: 0.35 }}
            style={{ transformOrigin: "50% 0%" }}
          >
            {/* The paper tag tied to a sack at the wholesale market, filled in with the next real harvest. */}
            <Link href={`/batches/${next._id}`} className="block w-72 rounded-box bg-secondary p-6 pt-4 text-secondary-content shadow-2xl">
              <span className="mx-auto mb-4 block size-5 rounded-full bg-neutral ring-4 ring-secondary-content/20" aria-hidden />
              <p className="font-medium">Next to be picked</p>
              <p className="mt-1 font-display text-3xl font-medium leading-tight">{next.cropName}</p>
              <p className="mt-1">{next.district}</p>
              <dl className="mt-4 space-y-1 border-t-2 border-dashed border-secondary-content/40 pt-4">
                <div className="flex justify-between"><dt>Harvest</dt><dd className="font-semibold">{formatDate(next.harvestDate)}</dd></div>
                <div className="flex justify-between"><dt>Price</dt><dd className="font-semibold">{formatMoney(next.pricePerKg)} / kg</dd></div>
                <div className="flex justify-between"><dt>Left</dt><dd className="font-semibold">{formatKg(next.availableKg)}</dd></div>
              </dl>
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}
