import { Star } from "lucide-react";
import type { FarmRating } from "@/lib/types";

export function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} className={`size-4 ${star <= Math.round(value) ? "fill-secondary text-secondary" : "text-base-300"}`} aria-hidden />
      ))}
    </span>
  );
}

/** The average of all reviews of one farm. */
export function FarmScore({ rating }: { rating?: FarmRating }) {
  if (!rating) return null;
  return (
    <span className="inline-flex shrink-0 items-center gap-1 font-semibold">
      <Star className="size-4 fill-secondary text-secondary" aria-hidden />
      {rating.average.toFixed(1)}
      <span className="font-normal">({rating.count})</span>
      <span className="sr-only">average farm rating</span>
    </span>
  );
}
