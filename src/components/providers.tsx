"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";
import { useState, type ReactNode } from "react";
import { Toaster } from "sonner";
import { ApiError } from "@/lib/api";
import { useIsDark } from "@/lib/theme";

const SCROLL_OPTIONS = {
  autoRaf: true,
  anchors: true,
  allowNestedScroll: true, // the chat, tables and menus keep their own scrolling
  stopInertiaOnNavigate: true,
  respectReducedMotion: true,
  prevent: (node: HTMLElement) => node.nodeName === "DIALOG",
};

export function Providers({ children }: { children: ReactNode }) {
  const isDark = useIsDark();
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 15_000,
            // A 4xx answer will not change by asking again.
            retry: (count, error) => count < 2 && !(error instanceof ApiError && error.status < 500),
          },
        },
      }),
  );
  return (
    <QueryClientProvider client={client}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
      <ReactLenis root options={SCROLL_OPTIONS} />
      <Toaster theme={isDark ? "dark" : "light"} position="top-center" richColors closeButton />
    </QueryClientProvider>
  );
}
