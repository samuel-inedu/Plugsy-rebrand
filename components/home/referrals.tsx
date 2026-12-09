"use client";

import { ShareNetwork, ShoppingBagOpen, Wallet } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { LIVE } from "@/lib/api";

const CODE = "PLUGX9";

export function Referrals() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [typed, setTyped] = useState(0);
  const [earned, setEarned] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(CODE.length);
      setEarned(1500);
      return;
    }
    let i = 0;
    const type = window.setInterval(() => {
      i += 1;
      setTyped(i);
      if (i >= CODE.length) {
        window.clearInterval(type);
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / 1000);
          setEarned(Math.round(1500 * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, 110);
    return () => window.clearInterval(type);
  }, [seen]);

  return (
    <section id="referrals" className="band-lit bg-band text-band-ink" aria-labelledby="ref-title">
      <div className="wrap section grid items-center gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <p className="font-display text-[clamp(6rem,17vw,12.5rem)] font-extrabold leading-[0.82] tracking-[-0.06em] text-band-ink" aria-hidden="true">
            30<span className="text-band-accent">%</span>
          </p>
          <h2 id="ref-title" className="mt-8 max-w-lg text-[clamp(1.9rem,3.8vw,3rem)] font-extrabold text-band-ink">
            Earn up to 30% every time someone uses your code.
          </h2>
          <p className="mt-5 max-w-md text-lg text-band-ink-2">
            Every Plugsy user gets a unique code. When someone completes an eligible purchase with it, your commission goes straight to your wallet.
          </p>
          <a href="/signup" className="btn btn-primary mt-9 h-14 px-7 text-base">Get your code</a>
        </div>

        <div ref={ref} className="relative">
          <div className="rounded-[var(--radius-panel)] border border-band-line bg-band-raised p-6 sm:p-8">
            <p className="text-sm text-band-ink-2">Your referral code</p>
            <div className="mt-3 flex items-center justify-between gap-4 rounded-2xl border border-dashed border-band-line bg-band px-5 py-4">
              <span className="font-display text-[clamp(1.8rem,4vw,2.4rem)] font-extrabold tracking-[0.08em] text-band-ink" aria-label={`Example code ${CODE}`}>
                {CODE.slice(0, typed)}
                <span className="ml-0.5 inline-block h-[0.9em] w-[3px] translate-y-[0.1em] bg-band-accent [animation:caret_1s_steps(1)_infinite]" style={{ opacity: typed >= CODE.length ? 0 : 1 }} aria-hidden="true" />
              </span>
              <span className="rounded-full border border-band-line px-3.5 py-1.5 text-sm text-band-ink">Copy</span>
            </div>
            <div className="mt-6 flex items-end justify-between gap-4 border-t border-band-line pt-6">
              <div>
                <p className="text-sm text-band-ink-2">Total earnings</p>
                <p className="mt-1 font-display text-[clamp(2rem,4.4vw,2.8rem)] font-extrabold tabular text-band-money">+₦{earned.toLocaleString("en-NG")}.00</p>
              </div>
              <p className="pb-2 text-sm text-band-ink-2">Example</p>
            </div>
          </div>

          <ol className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              { icon: ShareNetwork, t: "Share your code", s: "On WhatsApp, X or anywhere" },
              { icon: ShoppingBagOpen, t: "Someone buys", s: "An eligible purchase" },
              { icon: Wallet, t: "You get paid", s: "Straight to your wallet" },
            ].map(({ icon: Icon, t, s }) => (
              <li key={t} className="rounded-2xl border border-band-line bg-band-raised p-4">
                <Icon size={22} className="text-band-accent" aria-hidden="true" />
                <p className="mt-3 font-medium text-band-ink">{t}</p>
                <p className="text-sm text-band-ink-2">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
