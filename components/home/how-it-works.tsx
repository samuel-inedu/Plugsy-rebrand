"use client";

import { CaretRight, Lifebuoy, ShoppingBagOpen, Storefront, Users, Wallet } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

const STEPS = [
  { title: "Create your account", body: "Sign up free in under a minute with your email. No card needed." },
  { title: "Choose what you need", body: "Explore digital products, open your own store, or build your professional portfolio." },
  { title: "Keep everything together", body: "Purchases, sales, wallet activity, referrals and support, all in one clear place." },
];

function Screen({ step }: { step: number }) {
  if (step === 0)
    return (
      <div className="flex h-full flex-col justify-center gap-3 p-6">
        <p className="font-display text-xl font-bold text-ink">Create your account</p>
        <p className="text-sm text-ink-2">It takes less than a minute.</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <div className="field flex items-center text-sm text-ink">Ada</div>
          <div className="field flex items-center text-sm text-ink">Obi</div>
        </div>
        <div className="field flex items-center text-sm text-ink">ada.obi@example.com</div>
        <div className="btn btn-primary mt-1 w-full">Continue with email</div>
      </div>
    );
  if (step === 1)
    return (
      <div className="flex h-full flex-col justify-center gap-3 p-6">
        <p className="font-display text-xl font-bold text-ink">What brings you here?</p>
        {[
          { icon: ShoppingBagOpen, t: "Buy digital products", s: "Courses, templates, tools", on: false },
          { icon: Storefront, t: "Sell what I make", s: "Open a store in minutes", on: true },
          { icon: Users, t: "Build my portfolio", s: "One link to share anywhere", on: false },
        ].map(({ icon: Icon, t, s, on }) => (
          <div key={t} className={`flex items-center gap-3 rounded-2xl border p-3.5 ${on ? "border-link bg-raised" : "border-line bg-surface"}`}>
            <span className={`grid size-10 place-items-center rounded-xl ${on ? "bg-primary text-on-primary" : "bg-raised text-link"}`}><Icon size={20} /></span>
            <span className="min-w-0">
              <span className="block text-sm font-medium text-ink">{t}</span>
              <span className="block text-xs text-ink-2">{s}</span>
            </span>
          </div>
        ))}
      </div>
    );
  return (
    <div className="flex h-full flex-col justify-center gap-4 p-6">
      <div className="rounded-2xl bg-[linear-gradient(150deg,#0a5cff,#0036b3)] p-4 text-white">
        <p className="text-xs text-white/75">Wallet balance</p>
        <p className="font-display text-2xl font-extrabold tabular">₦48,250.00</p>
      </div>
      <div>
        <p className="mb-2 px-1 text-xs text-ink-2">Account</p>
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface text-sm">
          {[
            { icon: ShoppingBagOpen, t: "Purchases", v: "4" },
            { icon: Storefront, t: "Sales", v: "₦36,000" },
            { icon: Wallet, t: "Referrals", v: "₦4,200" },
            { icon: Lifebuoy, t: "Support", v: "" },
          ].map(({ icon: Icon, t, v }) => (
            <li key={t} className="flex items-center gap-3 px-3.5 py-3">
              <Icon size={18} className="text-link" />
              <span className="text-ink">{t}</span>
              <span className="ml-auto tabular text-ink-2">{v}</span>
              <CaretRight size={14} className="text-ink-2" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Phone({ active, className = "" }: { active: number; className?: string }) {
  return (
    <div className={`relative mx-auto rounded-[2.6rem] border border-line-strong bg-bg p-2.5 shadow-lift ${className}`}>
      <div className="relative h-full overflow-hidden rounded-[2.1rem] bg-bg">
        <div className="absolute left-1/2 top-2.5 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-ink/90" />
        {STEPS.map((_, i) => (
          <div
            key={i}
            className="absolute inset-0 pt-8 transition-[opacity,transform] duration-500 ease-[var(--ease-out)]"
            style={{ opacity: i === active ? 1 : 0, transform: `translateY(${(i - active) * 24}px)` }}
          >
            <Screen step={i} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  // Desktop: the step in the middle of the screen drives the phone. Phones: tap a step.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    let io: IntersectionObserver | null = null;
    const start = () => {
      io?.disconnect();
      if (!mq.matches) return;
      io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.step))),
        { rootMargin: "-45% 0px -45% 0px" },
      );
      refs.current.forEach((el) => el && io!.observe(el));
    };
    start();
    mq.addEventListener("change", start);
    return () => {
      io?.disconnect();
      mq.removeEventListener("change", start);
    };
  }, []);

  return (
    <section id="how-it-works" className="section bg-surface" aria-labelledby="how-title">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <h2 id="how-title" className="text-[clamp(2.1rem,4.6vw,3.6rem)] font-extrabold text-ink">Three steps. That&apos;s it.</h2>

          {/* Phones and tablets: the same device as desktop, above the steps */}
          <div className="mt-10 lg:hidden" aria-hidden="true">
            <Phone active={active} className="h-[460px] w-[264px]" />
          </div>

          <ol className="relative mt-10 lg:mt-16">
            <span className="absolute bottom-6 left-[19px] top-6 w-px bg-line" aria-hidden="true" />
            <span
              className="absolute left-[19px] top-6 w-px origin-top bg-link transition-transform duration-700 ease-[var(--ease-out)]"
              style={{ height: "calc(100% - 3rem)", transform: `scaleY(${active / (STEPS.length - 1)})` }}
              aria-hidden="true"
            />
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                data-step={i}
                className="relative pb-8 last:pb-0 lg:min-h-[44vh] lg:pb-0"
              >
                <button type="button" onClick={() => setActive(i)} aria-pressed={i === active} className="flex w-full gap-5 text-left lg:pointer-events-none lg:gap-6">
                  <span
                    className={`relative z-10 grid size-10 shrink-0 place-items-center rounded-full border font-display text-sm font-bold transition-colors duration-500 ${
                      i <= active ? "border-primary bg-primary text-on-primary" : "border-line-strong bg-surface text-ink-2"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="block pt-1.5">
                    <span className={`block font-display text-[1.3rem] font-bold tracking-[-0.02em] transition-colors duration-500 sm:text-[1.7rem] ${i === active ? "text-ink" : "text-ink-2"}`}>
                      {s.title}
                    </span>
                    <span className="mt-1.5 block max-w-sm text-[0.95rem] text-ink-2 sm:text-base">{s.body}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        {/* Desktop: one sticky device whose screen follows the active step */}
        <div className="hidden lg:block" aria-hidden="true">
          <div className="sticky top-[calc(50vh-280px)]">
            <Phone active={active} className="h-[560px] w-[320px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
