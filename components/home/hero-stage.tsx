"use client";

import { ArrowUpRight, CheckCircle, HandsClapping, Heart, ShieldCheck } from "@phosphor-icons/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { photoSrc } from "@/lib/photos";
import { BOWL, MARK_VIEWBOX, PLUG } from "../logo-paths";

const START = 47200;
const END = 48250;

function useCountUp(active: boolean, from: number, to: number, ms = 1100) {
  const [value, setValue] = useState(from);
  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(from + (to - from) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, from, to, ms]);
  return value;
}

const fmt = (n: number) => "₦" + n.toLocaleString("en-NG") + ".00";

/**
 * The hero's signature: a cable runs out of the Plugsy plug and "powers up" three real pieces
 * of the product in turn: a marketplace sale, a creator portfolio, and the wallet.
 * Sizes are in em off a container-relative font size, so the whole stage scales as one.
 */
export function HeroStage() {
  const ref = useRef<HTMLDivElement>(null);
  const [paid, setPaid] = useState(false);
  const balance = useCountUp(paid, START, END);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setTimeout(() => setPaid(true), reduce ? 0 : 2100);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div ref={ref} className="hero-stage relative mx-auto w-full max-w-[620px] [container-type:inline-size]" aria-hidden="true">
      <div className="stage-inner relative aspect-[1/1.02] w-full">
        {/* Glow ground */}
        <div className="mesh grain absolute inset-[4%] rounded-[2.4em] opacity-90 dark:opacity-70" />
        <div className="absolute inset-[4%] rounded-[2.4em] ring-1 ring-inset ring-line" />

        {/* Cable */}
        <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 102" preserveAspectRatio="none">
          <path
            className="cable"
            d="M 89.5 12 C 89.5 21.5, 77 21.5, 63 21.5 M 30 33.8 C 30 47, 33 52, 43 52 M 80 85.2 C 80 91.5, 73 88, 63 88"
            fill="none"
            stroke="var(--link)"
            strokeWidth="2.2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            pathLength={100}
          />
          <path
            className="pulse"
            d="M 89.5 12 C 89.5 21.5, 77 21.5, 63 21.5 M 30 33.8 C 30 47, 33 52, 43 52 M 80 85.2 C 80 91.5, 73 88, 63 88"
            fill="none"
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            pathLength={260}
            strokeDasharray="14 260"
          />
        </svg>

        {/* Sockets where the cable meets each card */}
        {[
          [63, 21.5, 1.1],
          [43, 52, 1.55],
          [63, 88, 2.0],
        ].map(([x, y, d]) => (
          <span
            key={`${x}-${y}`}
            className="socket absolute z-20 size-[0.7em] -translate-x-1/2 -translate-y-1/2 rounded-full border-[0.18em] border-surface bg-[var(--link)]"
            style={{ left: `${x}%`, top: `${(y / 102) * 100}%`, animationDelay: `${d}s` }}
          />
        ))}

        {/* The plug (from the logo) */}
        <div className="plug-node absolute right-[5%] top-[1%] grid size-[4.2em] place-items-center rounded-[1.3em] bg-ink text-bg shadow-lift">
          <svg viewBox={MARK_VIEWBOX} className="h-[2.2em] w-auto" fill="currentColor" fillRule="evenodd">
            <path d={BOWL} />
            <path d={PLUG} className="plug-path" />
          </svg>
        </div>

        {/* 1. Marketplace sale */}
        <div className="node node-1 absolute left-[7%] top-[9%] w-[56%] rounded-[1.4em] border border-line bg-surface p-[0.9em] shadow-lift">
          <div className="flex items-center gap-[0.8em]">
            <div className="relative aspect-square w-[4.4em] shrink-0 overflow-hidden rounded-[0.9em] bg-band">
              <Image src={photoSrc("editing")} alt="" fill sizes="96px" className="object-cover" priority />
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-[0.98em] font-bold leading-tight text-ink">CapCut Motion Masterclass</p>
              <p className="mt-[0.2em] text-[0.78em] text-ink-2">Seyi Okafor</p>
              <p className="mt-[0.35em] font-display text-[1.05em] font-bold tabular text-ink">₦12,500</p>
            </div>
          </div>
          <div className="mt-[0.8em] flex items-center justify-between rounded-[0.8em] bg-raised px-[0.8em] py-[0.55em] text-[0.76em]">
            <span className="flex items-center gap-[0.4em] text-ink">
              <ShieldCheck weight="fill" className="text-link" size="1.25em" /> Protected checkout
            </span>
            <span className="font-medium text-link">Buy now</span>
          </div>
        </div>

        {/* 2. Creator portfolio */}
        <div className="node node-2 absolute right-[7%] top-[39%] w-[50%] overflow-hidden rounded-[1.4em] border border-line bg-surface shadow-lift">
          <div className="mesh h-[3.6em]" />
          <div className="px-[1em] pb-[1em]">
            <Image src={photoSrc("amaka")} alt="" width={64} height={64} sizes="128px" priority className="-mt-[1.7em] size-[3.4em] rounded-full border-[0.2em] border-surface object-cover" />
            <p className="mt-[0.45em] font-display text-[1em] font-bold leading-tight text-ink">Amaka Eze</p>
            <p className="text-[0.76em] text-ink-2">Brand designer, Enugu</p>
            <div className="mt-[0.7em] grid grid-cols-3 gap-[0.35em]">
              {(["swatches", "greenPortrait", "tablet"] as const).map((k) => (
                <span key={k} className="relative aspect-square overflow-hidden rounded-[0.5em] bg-raised">
                  <Image src={photoSrc(k)} alt="" fill sizes="120px" className="object-cover" />
                </span>
              ))}
            </div>
            <div className="mt-[0.7em] flex items-center gap-[0.9em] text-[0.76em] text-ink-2">
              <span className="flex items-center gap-[0.3em]"><Heart weight="fill" className="text-link" size="1.2em" /> 214</span>
              <span className="flex items-center gap-[0.3em]"><HandsClapping weight="fill" className="text-link" size="1.2em" /> 96</span>
              <span className="ml-auto flex items-center gap-[0.2em] font-medium text-link">Hire <ArrowUpRight size="1.1em" /></span>
            </div>
          </div>
        </div>

        {/* 3. Wallet */}
        <div className="node node-3 absolute bottom-[6%] left-[9%] w-[54%] rounded-[1.4em] bg-[linear-gradient(150deg,#0a5cff,#0036b3)] p-[1.1em] text-white shadow-lift">
          <p className="text-[0.76em] text-white/75">Withdrawable balance</p>
          <p className="mt-[0.2em] font-display text-[1.75em] font-extrabold tabular tracking-tight">{fmt(balance)}</p>
          <div className={`payout mt-[0.8em] flex items-center justify-between rounded-[0.8em] bg-white/12 px-[0.8em] py-[0.55em] text-[0.78em] ${paid ? "is-in" : ""}`}>
            <span className="flex items-center gap-[0.4em]">
              <CheckCircle weight="fill" size="1.25em" /> Referral payout
            </span>
            <span className="font-medium tabular">+₦1,050.00</span>
          </div>
        </div>
      </div>

      <style>{`
        .hero-stage .stage-inner { font-size: 16px; font-size: clamp(10.5px, 2.65cqw, 16px); }
        .hero-stage .cable { stroke-dasharray: 100; stroke-dashoffset: 100; animation: draw 1.5s .7s var(--ease-in-out) forwards; opacity: .85; }
        .hero-stage .pulse { stroke-dashoffset: 260; opacity: 0; animation: pulse-travel 2.8s 2.3s linear 3; }
        .hero-stage .socket { animation: spark-in .45s var(--ease-out) both; }
        @keyframes spark-in { from { opacity: 0; transform: translate(-50%,-50%) scale(.2); } to { opacity: 1; transform: translate(-50%,-50%) scale(1); } }
        .hero-stage .plug-node { animation: pop .7s .35s var(--ease-out) both; }
        .hero-stage .plug-path { animation: plug-in .7s .75s var(--ease-out) both; }
        .hero-stage .node { animation: pop .8s var(--ease-out) both; }
        .hero-stage .node-1 { animation-delay: .9s; }
        .hero-stage .node-2 { animation-delay: 1.35s; }
        .hero-stage .node-3 { animation-delay: 1.8s; }
        .hero-stage .payout { opacity: 0; transform: translateY(.6em); transition: opacity .5s var(--ease-out), transform .5s var(--ease-out); }
        .hero-stage .payout.is-in { opacity: 1; transform: none; }
        @media (prefers-reduced-motion: reduce) {
          .hero-stage .cable { stroke-dashoffset: 0; }
          .hero-stage .pulse { display: none; }
        }
      `}</style>
    </div>
  );
}
