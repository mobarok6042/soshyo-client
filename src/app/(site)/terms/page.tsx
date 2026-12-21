import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Terms of Service" };

const SECTIONS = [
  {
    title: "Test mode",
    body: ["Soshyo is a demonstration website. Payments run in the test modes of Stripe and SSLCommerz, so no real money is taken and no produce is delivered."],
  },
  {
    title: "Your account",
    body: [
      "Give correct details and keep your password private.",
      "Farmer groups can post harvests only after an admin has verified them.",
    ],
  },
  {
    title: "Pre-orders",
    body: [
      "A pre-order is confirmed once its payment is confirmed. If the last kilos are sold first, the order is cancelled and marked for a refund.",
      "Harvest dates are estimates, because weather can change them.",
      "If a farm cancels a batch, every paid order in it is marked for a refund.",
    ],
  },
  {
    title: "Fair use",
    body: [
      "Do not post false harvests, use someone else's account, or try to disrupt the website.",
      "Accounts that break these terms can be closed.",
      "The AI assistant can make mistakes. Check the batch page before you order.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="21 December 2026"
      intro="By using Soshyo you agree to these terms."
      sections={SECTIONS}
    />
  );
}
