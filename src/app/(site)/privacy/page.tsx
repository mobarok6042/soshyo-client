import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Privacy Policy" };

const SECTIONS = [
  {
    title: "What we store",
    body: [
      "Your account: name, email, account type, and the phone, district, address, farm name and photo you choose to add.",
      "If you continue with Google, we receive your name, email address and profile photo. We do not get access to your Gmail, contacts, files or Google password.",
      "Your orders: quantity, delivery address, phone number, amount and payment result. Card and mobile banking details are entered on the Stripe or SSLCommerz page and never reach Soshyo.",
      "Login sessions, including the IP address and browser used, to keep accounts secure.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "To run your account, take pre-orders and show you their status.",
      "We do not sell your data or use it for advertising. Google account data is used only to sign you in and fill in your profile.",
    ],
  },
  {
    title: "Who can see it",
    body: [
      "The farmer group you order from sees your name, phone number and delivery address for that order.",
      "If you review a delivered order, your first name, rating and review are public.",
      "Soshyo admins can see accounts and payment records.",
      "Stripe or SSLCommerz, whichever you choose, receives the contact and order details needed to take a payment.",
      "Messages to the AI assistant are processed by Google Gemini, so please do not share private details there.",
      "Our data is stored with MongoDB Atlas and the website runs on Vercel.",
    ],
  },
  {
    title: "Cookies",
    body: ["We use only the cookies needed to keep you logged in."],
  },
  {
    title: "Your choices",
    body: [
      "You can correct your details on the Profile page at any time.",
      "You can remove Soshyo's access in your Google account settings.",
      "To have your account and its data deleted, write to the support email shown on the Google sign-in screen for Soshyo.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="21 December 2026"
      intro="This page explains what Soshyo stores about you, why, and who can see it."
      sections={SECTIONS}
    />
  );
}
