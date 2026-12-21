import { CreditCard, Scale, Truck, Wheat } from "lucide-react";
import { Reveal } from "./reveal";

const STEPS = [
  { Icon: Wheat, title: "Choose a Harvest", text: "Browse batches that are still growing, with the farm, district and harvest date on each one." },
  { Icon: Scale, title: "Pre-order in kg", text: "Order as many kilos as you need, from the farm's minimum up to what is left." },
  { Icon: CreditCard, title: "Pay Securely", text: "Pay by card with Stripe, or by card or mobile banking with SSLCommerz. Your kilos are reserved once the payment is confirmed." },
  { Icon: Truck, title: "Get It Delivered After Harvest", text: "The farm picks, packs and sends it. You follow every step from your dashboard." },
];

export function HowItWorks() {
  return (
    <section className="bg-base-200">
      <div className="section">
        <h2 className="section-title mb-12">How Soshyo works</h2>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.08}>
                <div className="mb-5 flex items-end justify-between border-b border-base-300 pb-4">
                  <span className="font-display text-5xl leading-none text-primary">{i + 1}</span>
                  <Icon className="size-7 text-secondary" strokeWidth={1.5} aria-hidden />
                </div>
                <h3 className="text-2xl font-medium">{title}</h3>
                <p className="mt-2">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
