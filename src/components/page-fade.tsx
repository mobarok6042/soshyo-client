"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Fades each page in. The key makes React mount it again when the path changes, not when a filter does. */
export function PageFade({ children }: { children: ReactNode }) {
  return (
    <div key={usePathname()} className="page-fade flex flex-1 flex-col">
      {children}
    </div>
  );
}
