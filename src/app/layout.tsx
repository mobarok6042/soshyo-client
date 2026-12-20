import type { Metadata } from "next";
import { Bricolage_Grotesque, Hind_Siliguri } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const heading = Bricolage_Grotesque({ variable: "--font-heading", subsets: ["latin"] });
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
    <html lang="en" data-theme="soshyo" className={`${heading.variable} ${body.variable}`}>
      <body className="flex min-h-dvh flex-col bg-base-100 font-sans text-base-content antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
