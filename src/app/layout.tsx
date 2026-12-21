import type { Metadata } from "next";
import { Hind_Siliguri, Newsreader } from "next/font/google";
import { Providers } from "@/components/providers";
import { ThemeToggle } from "@/components/theme-toggle";
import { LIGHT, THEME_SCRIPT } from "@/lib/theme-config";
import "./globals.css";

const heading = Newsreader({ variable: "--font-heading", subsets: ["latin"] });
// Covers Bangla as well as Latin, because the AI assistant can answer in both.
const body = Hind_Siliguri({
  variable: "--font-body",
  subsets: ["latin", "bengali"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: { default: "Soshyo | Pre-order the harvest", template: "%s | Soshyo" },
  description:
    "Pre-order mangoes, rice, honey and more from verified farmer groups in Bangladesh, before the harvest is picked.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The script below can change data-theme before React starts, so that difference is expected.
    <html
      lang="en"
      data-theme={LIGHT}
      data-scroll-behavior="smooth"
      className={`${heading.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col bg-base-100 font-sans text-base-content antialiased">
        <Providers>
          {children}
          <ThemeToggle />
        </Providers>
      </body>
    </html>
  );
}
