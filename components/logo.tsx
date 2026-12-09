"use client";

import { useEffect, useState } from "react";
import { BOWL, MARK_VIEWBOX, PLUG, WORD, WORD_VIEWBOX } from "./logo-paths";

/**
 * Plugsy mark + wordmark. On the first visit of a session the plug slides into the "P"
 * and the wordmark lights up (under 0.8s, never blocks anything).
 */
export function Logo({ className = "", animate = false }: { className?: string; animate?: boolean }) {
  const [play, setPlay] = useState(false);

  useEffect(() => {
    if (!animate) return;
    try {
      if (sessionStorage.getItem("plugsy-intro")) return;
      sessionStorage.setItem("plugsy-intro", "1");
    } catch {
      /* private mode: still fine to play */
    }
    setPlay(true);
  }, [animate]);

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} data-play={play || undefined}>
      <svg viewBox={MARK_VIEWBOX} className="h-[1.9em] w-auto shrink-0 overflow-visible" aria-hidden="true" fill="currentColor" fillRule="evenodd">
        <path d={BOWL} />
        <path d={PLUG} className="logo-plug" />
        <circle cx="662" cy="500" r="16" className="logo-spark" fill="var(--link)" />
      </svg>
      <svg viewBox={WORD_VIEWBOX} className="logo-word h-[0.78em] w-auto" aria-hidden="true" fill="currentColor">
        <path d={WORD} />
      </svg>
      <span className="sr-only">Plugsy</span>
      <style>{`
        .logo-spark { opacity: 0; transform-box: fill-box; transform-origin: center; }
        [data-play] .logo-plug { animation: plug-in .62s var(--ease-out) both; }
        [data-play] .logo-spark { animation: spark .5s .5s var(--ease-out) both; }
        [data-play] .logo-word { animation: rise .6s .28s var(--ease-out) both; }
      `}</style>
    </span>
  );
}
