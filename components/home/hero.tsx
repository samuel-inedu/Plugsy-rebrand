import { Coins, Gift, ShieldCheck, Storefront, UserSquare, Wallet } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { LIVE } from "@/lib/api";
import { HeroStage } from "./hero-stage";

export function Hero() {
  return (
    <section className="relative isolate overflow-clip pt-24 sm:pt-32 lg:pt-36" aria-labelledby="hero-title">
      <div className="wrap grid items-center gap-12 pb-16 lg:min-h-[calc(100svh-9rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-10 lg:pb-20">
        <div className="max-w-xl">
          <h1 id="hero-title" className="font-display text-[clamp(2.6rem,11vw,3.4rem)] sm:text-[clamp(3.1rem,7.4vw,6.1rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-ink">
            <span className="enter block" style={{ ["--d" as string]: 60 }}>Build.</span>
            <span className="enter block" style={{ ["--d" as string]: 160 }}>Sell.</span>
            <span className="enter glow-text block pb-[0.08em]" style={{ ["--d" as string]: 260 }}>Get paid.</span>
          </h1>
          <p className="enter mt-5 max-w-md text-base leading-relaxed text-ink-2 sm:mt-7 sm:text-[1.15rem]" style={{ ["--d" as string]: 380 }}>
            One account for your digital store, your portfolio and your wallet. Smart, low cost and for all.
          </p>
          <div className="enter mt-7 flex gap-2.5 sm:mt-9 sm:gap-3" style={{ ["--d" as string]: 480 }}>
            <Link href="/signup" className="btn btn-primary h-12 px-5 text-[0.95rem] sm:h-14 sm:px-7 sm:text-base">Get started free</Link>
            <Link href="/signin" className="btn btn-ghost h-12 px-5 text-[0.95rem] sm:h-14 sm:px-7 sm:text-base">
              <span className="sm:hidden">Sign in</span>
              <span className="hidden sm:inline">I have an account</span>
            </Link>
          </div>
          <ul className="enter mt-7 flex flex-col gap-2.5 text-[0.88rem] text-ink-2 sm:mt-9 sm:flex-row sm:gap-7 sm:text-[0.92rem]" style={{ ["--d" as string]: 580 }}>
            <li className="flex items-center gap-2">
              <ShieldCheck size={20} className="text-link" aria-hidden="true" />
              Protected checkout with Flutterwave
            </li>
            <li className="flex items-center gap-2">
              <Coins size={20} className="text-link" aria-hidden="true" />
              Up to 30% on referrals
            </li>
          </ul>

          {/* Phones and tablets: app-style shortcuts so the main places are one tap away */}
          <nav aria-label="Shortcuts" className="enter mt-8 lg:hidden" style={{ ["--d" as string]: 640 }}>
            <ul className="grid grid-cols-4 gap-2">
              {[
                { href: "/marketplace", label: "Shop", icon: Storefront },
                { href: LIVE.portfolio, label: "Portfolio", icon: UserSquare },
                { href: "/signin", label: "Wallet", icon: Wallet },
                { href: "/#referrals", label: "Refer", icon: Gift },
              ].map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <Link href={href} className="flex flex-col items-center gap-2 rounded-2xl border border-line bg-surface px-1 py-3 text-[0.8rem] font-medium text-ink shadow-card">
                    <span className="grid size-10 place-items-center rounded-xl bg-raised text-link">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <HeroStage />
      </div>
    </section>
  );
}
