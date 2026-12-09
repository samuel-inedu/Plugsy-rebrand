"use client";

import { useEffect, useState } from "react";
import { BOWL, MARK_VIEWBOX, PLUG, WORD, WORD_VIEWBOX } from "../logo-paths";

export const INTRO_KEY = "plugsy-opened";
const COLS = 8;
const ROWS = 6;

/**
 * Opening screen, once per visit: the mark slides up, the wordmark rises under it,
 * then the blue screen breaks into tiles that clear away onto the home page.
 * A tiny script in the layout decides before first paint whether it shows at all.
 */
export function Intro() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.hasAttribute("data-intro")) {
      setGone(true);
      return;
    }
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {}
    root.style.overflow = "hidden";
    const t = window.setTimeout(() => {
      root.removeAttribute("data-intro");
      root.style.overflow = "";
      setGone(true);
    }, 2900);
    return () => {
      // Dev mode mounts twice, so only stop the timer here; the attribute ends the show
      window.clearTimeout(t);
      root.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-tiles" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)` }}>
        {Array.from({ length: COLS * ROWS }, (_, i) => {
          const r = Math.floor(i / COLS);
          const c = i % COLS;
          // Clears from the centre outwards
          const d = Math.abs(c - (COLS - 1) / 2) + Math.abs(r - (ROWS - 1) / 2);
          return <span key={i} style={{ "--t": d } as React.CSSProperties} />;
        })}
      </div>
      <div className="intro-logo">
        <span className="intro-mask">
          <svg viewBox={MARK_VIEWBOX} className="intro-mark" fill="currentColor" fillRule="evenodd">
            <path d={BOWL} />
            <path d={PLUG} />
          </svg>
        </span>
        <span className="intro-mask">
          <svg viewBox={WORD_VIEWBOX} className="intro-word" fill="currentColor">
            <path d={WORD} />
          </svg>
        </span>
      </div>
    </div>
  );
}
