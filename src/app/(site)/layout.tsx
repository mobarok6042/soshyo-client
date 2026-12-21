import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PageFade } from "@/components/page-fade";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <PageFade>{children}</PageFade>
      </main>
      <Footer />
    </>
  );
}
