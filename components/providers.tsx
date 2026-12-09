"use client";

import { ThemeProvider } from "next-themes";
import { useEffect } from "react";

/** Smooth scrolling only where it helps: fine pointer, enough memory, no reduced motion, no data saver. */
function useSmoothScroll() {
  useEffect(() => {
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const capable =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      (nav.deviceMemory ?? 8) >= 4 &&
      !nav.connection?.saveData;
    if (!capable) return;

    let raf = 0;
    let destroy: (() => void) | undefined;
    import("lenis").then(({ default: Lenis }) => {
      const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
      (window as unknown as { __lenis?: unknown }).__lenis = lenis;
      const loop = (t: number) => {
        lenis.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      destroy = () => {
        cancelAnimationFrame(raf);
        lenis.destroy();
      };
    });
    return () => destroy?.();
  }, []);
}

export function Providers({ children }: { children: React.ReactNode }) {
  useSmoothScroll();
  return (
    <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </ThemeProvider>
  );
}
