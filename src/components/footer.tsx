import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { CROP_TYPES } from "@/lib/constants";
import { Logo } from "./logo";

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    path: "M13.5 22v-8h2.700l.4-3.200h-3.100V8.800c0-.9.3-1.6 1.6-1.600h1.700V4.300c-.3 0-1.3-.1-2.4-.1-2.5 0-4.1 1.5-4.1 4.200v2.400H7.500V14h2.800v8h3.200Z",
  },
  {
    label: "X",
    href: "https://x.com/",
    path: "M17.8 3h3.100l-6.8 7.700L22 21h-6.300l-4.9-6.400L5.2 21H2.100l7.2-8.300L1.7 3h6.400l4.4 5.900L17.8 3Zm-1.1 16.200h1.700L7.1 4.700H5.300l11.4 14.500Z",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    path: "M22.5 7.200a2.8 2.8 0 0 0-2-2C18.8 4.7 12 4.7 12 4.700s-6.8 0-8.5.5a2.8 2.8 0 0 0-2 2C1 8.9 1 12 1 12s0 3.1.5 4.800a2.8 2.8 0 0 0 2 2c1.7.5 8.5.5 8.5.5s6.8 0 8.5-.5a2.8 2.8 0 0 0 2-2c.5-1.7.5-4.8.5-4.800s0-3.1-.5-4.800ZM9.8 15.300V8.700l5.7 3.3-5.7 3.300Z",
  },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-neutral text-neutral-content">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo tone="light" />
          <p>The harvest, straight from the farmer who grew it.</p>
          <ul className="flex gap-2">
            {SOCIALS.map(({ label, href, path }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="flex size-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white/15">
                  <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
                    <path d={path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Quick links">
          <h2 className="mb-3 text-lg font-medium">Quick links</h2>
          <ul className="space-y-2">
            <li><Link href="/batches" className="hover:underline">Harvest Batches</Link></li>
            <li><Link href="/assistant" className="hover:underline">AI Assistant</Link></li>
            <li><Link href="/about" className="hover:underline">How it works</Link></li>
            <li><Link href="/register" className="hover:underline">Sell your harvest</Link></li>
            <li><Link href="/privacy" className="hover:underline">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:underline">Terms of Service</Link></li>
          </ul>
        </nav>
        <nav aria-label="Crop categories">
          <h2 className="mb-3 text-lg font-medium">Crop categories</h2>
          <ul className="space-y-2">
            {CROP_TYPES.map((category) => (
              <li key={category}>
                <Link href={`/batches?category=${encodeURIComponent(category)}`} className="hover:underline">
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 text-lg font-medium">Contact</h2>
          <ul className="space-y-2">
            <li className="flex gap-2"><Mail className="mt-1 size-4 shrink-0" aria-hidden /> <a href="mailto:mhossen.dev@gmail.com" className="break-all hover:underline">mhossen.dev@gmail.com</a></li>
            <li className="flex gap-2"><Phone className="mt-1 size-4 shrink-0" aria-hidden /> <a href="tel:+8801610102698" className="hover:underline">01610102698</a></li>
            <li className="flex gap-2"><MapPin className="mt-1 size-4 shrink-0" aria-hidden /> Sirajgonj, Bangladesh</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/15 px-4 py-5 pb-20 text-center text-sm sm:pb-5">© 2026 Soshyo. All rights reserved.</p>
    </footer>
  );
}
