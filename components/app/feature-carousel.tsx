"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import bag from "@/public/art/bag.png";
import frames from "@/public/art/frames.png";
import link from "@/public/art/link.png";
import wallet from "@/public/art/wallet.png";

type Slide = { tone: "blue" | "ink" | "paper"; top: string; bottom: string; text: string; cta: string; href: string; art: StaticImageData; artClass: string };

const SLIDES: Slide[] = [
  { tone: "blue", top: "Sell digital", bottom: "products", text: "Courses, templates and presets. Open a store free in minutes.", cta: "Start selling", href: "/signup", art: bag, artClass: "h-[150px] -right-1 -bottom-3 rotate-[-6deg] lg:h-[330px] lg:right-[6%] lg:-bottom-6" },
  { tone: "ink", top: "Build your", bottom: "portfolio", text: "Show your best work in one clean page clients trust.", cta: "Create portfolio", href: "https://www.plugsy.ng/portfolio", art: frames, artClass: "h-[142px] right-2 -bottom-2 rotate-[8deg] lg:h-[300px] lg:right-[7%] lg:-bottom-4" },
  { tone: "paper", top: "One link for", bottom: "everything", text: "Your store, work and socials behind a single link.", cta: "Claim your link", href: "/signup", art: link, artClass: "h-[150px] -right-4 -bottom-4 lg:h-[330px] lg:right-[5%] lg:-bottom-8" },
  { tone: "blue", top: "Get paid", bottom: "in naira", text: "Payouts straight to your bank, with every sale protected.", cta: "Open wallet", href: "/signin", art: wallet, artClass: "h-[132px] right-2 -bottom-1 rotate-[7deg] lg:h-[280px] lg:right-[7%] lg:-bottom-2" },
];

const INTERVAL = 5200;

/** The home's lead block: four feature banners that swipe sideways and rotate on their own. */
export function FeatureCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((i: number) => {
    const el = track.current;
    const slide = el?.children[i] as HTMLElement | undefined;
    if (el && slide) el.scrollTo({ left: slide.offsetLeft - el.offsetLeft - 22, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { root: el, threshold: 0.6 },
    );
    Array.from(el.children).forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => go((active + 1) % SLIDES.length), INTERVAL);
    return () => window.clearTimeout(t);
  }, [active, paused, go]);

  return (
    <section aria-roledescription="carousel" aria-label="What you can do on Plugsy">
      <div
        ref={track}
        onPointerDown={() => setPaused(true)}
        onPointerUp={() => window.setTimeout(() => setPaused(false), 4000)}
        className="no-scrollbar flex snap-x snap-mandatory gap-[22px] overflow-x-auto scroll-px-[22px] px-[22px]"
      >
        {SLIDES.map((s, i) => (
          <Link
            key={s.top}
            href={s.href}
            data-i={i}
            className={`feature feature-${s.tone} relative isolate flex h-[176px] w-[90%] shrink-0 snap-start flex-col overflow-hidden rounded-[20px] p-[18px] lg:h-[360px] lg:rounded-[28px] lg:p-12 transition-transform duration-300 active:scale-[0.985]`}
          >
            <div className="relative z-10 max-w-[60%]">
              <h2 className="app-title text-[1.12rem] font-semibold leading-[1.15] tracking-[-0.02em] lg:text-[2.9rem] lg:leading-[1.02] lg:tracking-[-0.035em]">
                {s.top} <span className="feature-muted">{s.bottom}</span>
              </h2>
              <p className="feature-desc mt-1.5 text-[0.66rem] leading-[1.45] lg:mt-4 lg:max-w-[420px] lg:text-[1rem]">{s.text}</p>
            </div>
            <span className="feature-cta relative z-10 mt-auto inline-flex h-8 w-fit items-center rounded-full px-3.5 text-[0.68rem] font-semibold lg:h-12 lg:px-6 lg:text-[0.9rem]">
              {s.cta}
            </span>
            <div className={`feature-art pointer-events-none absolute ${s.artClass} ${active === i ? "is-on" : ""}`}>
              <Image src={s.art} alt="" unoptimized priority={i === 0} className="h-full w-auto drop-shadow-[0_14px_18px_rgba(0,0,0,0.35)]" />
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-3.5 flex justify-center gap-1.5" role="tablist" aria-label="Choose a banner">
        {SLIDES.map((s, i) => (
          <button
            key={s.top}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-label={`Banner ${i + 1} of ${SLIDES.length}`}
            onClick={() => go(i)}
            className={`relative h-1.5 overflow-hidden rounded-full bg-line-strong transition-[width] duration-500 ${active === i ? "w-7" : "w-1.5"}`}
          >
            {active === i ? (
              <span
                key={`${i}-${paused}`}
                className={`dot-fill absolute inset-y-0 left-0 rounded-full bg-deep ${paused ? "w-full" : ""}`}
                style={{ animationDuration: `${INTERVAL}ms`, animationPlayState: paused ? "paused" : "running" }}
              />
            ) : null}
          </button>
        ))}
      </div>
    </section>
  );
}
