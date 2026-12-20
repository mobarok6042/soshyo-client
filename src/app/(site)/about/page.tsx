import type { Metadata } from "next";
import Link from "next/link";
import { HowItWorks } from "@/components/how-it-works";
import { Photo } from "@/components/photo";
import { CREDITS, PHOTOS } from "@/lib/photos";

export const metadata: Metadata = { title: "About" };

const QUESTIONS = [
  { q: "When do I pay?", a: "When you place the pre-order. The farmer knows the demand before picking starts, and your kilos are set aside for you." },
  { q: "What if the harvest fails?", a: "If a flood or storm ruins a harvest, the farm cancels the batch and every paid order in it is marked for a refund." },
  { q: "Who can sell here?", a: "Farmer groups and cooperatives. An admin checks each account before it can post its first batch." },
  { q: "What if two people buy the last kilos?", a: "The first confirmed payment gets them. The other order is cancelled and marked for a full refund." },
];

export default function AboutPage() {
  return (
    <>
      <section className="section grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h1 className="section-title">Fewer hands between the field and your kitchen</h1>
          <div className="mt-5 space-y-4 text-lg">
            <p>In Bangladesh a mango can pass through three or four middlemen before it reaches a city buyer. The farmer earns little, and the buyer pays more for fruit nobody can trace.</p>
            <p>Soshyo means crop in Bangla. Farmer groups post a harvest before it is picked, buyers reserve the kilos they want, and the produce goes directly from one to the other.</p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/batches" className="btn btn-primary">Browse Harvests</Link>
            <Link href="/register?type=operator" className="btn">Sell Your Harvest</Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-box bg-base-200">
          <Photo src={PHOTOS.farmer.src} alt="A farmer working in a field in Bangladesh" />
        </div>
      </section>
      <HowItWorks />
      <section className="section">
        <h2 className="section-title mb-8">Common questions</h2>
        <dl className="grid gap-x-12 gap-y-8 md:grid-cols-2">
          {QUESTIONS.map(({ q, a }) => (
            <div key={q}>
              <dt className="font-display text-xl font-semibold">{q}</dt>
              <dd className="mt-2">{a}</dd>
            </div>
          ))}
        </dl>
        <details className="mt-14 border-t border-base-300 pt-5">
          <summary className="cursor-pointer font-semibold">Photo credits</summary>
          <ul className="mt-3 space-y-1 text-sm">
            {CREDITS.map(({ title, by, license }) => (
              <li key={title}>{title}, by {by}, {license}, Wikimedia Commons</li>
            ))}
          </ul>
        </details>
      </section>
    </>
  );
}
