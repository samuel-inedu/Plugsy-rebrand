import {
  ArrowUpRight,
  Bell,
  Briefcase,
  CaretRight,
  Clock,
  Headset,
  LockKey,
  MagnifyingGlass,
  SealCheck,
  ShoppingBag,
  SlidersHorizontal,
  Storefront,
  UsersThree,
  Wallet,
} from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { featuredProducts, LIVE, naira } from "@/lib/api";
import { creators } from "@/lib/data";
import { photoSrc } from "@/lib/photos";
import { CATEGORIES } from "@/lib/types";
import { BOWL, MARK_VIEWBOX, PLUG } from "../logo-paths";
import { ThemeToggle } from "../theme-toggle";
import { Avatar, Verified } from "../product-ui";

function SectionHead({ title, href, more = "See all" }: { title: string; href: string; more?: string }) {
  return (
    <div className="mb-3 flex items-center justify-between px-5">
      <h2 className="font-display text-[1.05rem] font-bold text-ink">{title}</h2>
      <Link href={href} className="inline-flex min-h-10 items-center gap-0.5 text-[0.82rem] font-medium text-link">
        {more} <CaretRight size={13} aria-hidden="true" />
      </Link>
    </div>
  );
}

/** Phones and tablets: Plugsy as an app. Greeting, search, a tile grid, then swipeable rows. */
export function MobileHome() {
  const featured = featuredProducts();

  return (
    <div className="pb-32 pt-[max(14px,env(safe-area-inset-top))]">
      {/* App bar */}
      <header className="flex items-center justify-between px-5">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-[9px] bg-ink text-bg">
            <svg viewBox={MARK_VIEWBOX} className="h-[14px] w-auto" fill="currentColor" fillRule="evenodd" aria-hidden="true">
              <path d={BOWL} />
              <path d={PLUG} />
            </svg>
          </span>
          <div className="leading-tight">
            <p className="text-[0.66rem] text-ink-2">Welcome to Plugsy</p>
            <h1 className="font-display text-[0.74rem] font-bold tracking-[-0.01em] text-ink">Build. Sell. Get paid.</h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle className="!size-9 !rounded-[10px] border border-line bg-surface" />
          <Link href="/signin" aria-label="Notifications" className="grid size-9 place-items-center rounded-[10px] border border-line bg-surface text-ink">
            <Bell size={18} aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Search */}
      <form action="/marketplace" className="mt-5 flex items-center gap-2 px-5" role="search">
        <label className="relative flex-1">
          <span className="sr-only">Search Plugsy</span>
          <MagnifyingGlass size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-2" aria-hidden="true" />
          <input
            name="q"
            type="search"
            placeholder="Search products and creators"
            className="h-12 w-full rounded-[12px] border border-line bg-surface pl-11 pr-4 text-ink outline-none placeholder:text-ink-2 focus:border-link"
          />
        </label>
        <Link href="/marketplace" aria-label="Filters" className="grid size-12 shrink-0 place-items-center rounded-[12px] border border-line bg-raised text-link">
          <SlidersHorizontal size={19} aria-hidden="true" />
        </Link>
      </form>

      {/* Shortcuts: six straight-to-it icons */}
      <nav aria-label="Shortcuts" className="mt-5 grid grid-cols-3 gap-2.5 px-5">
        {[
          { href: "/marketplace", icon: ShoppingBag, label: "Shop" },
          { href: "/signup", icon: Storefront, label: "Sell" },
          { href: LIVE.portfolio, icon: Briefcase, label: "Portfolio" },
          { href: "/signin", icon: Wallet, label: "Wallet" },
          { href: "/signup", icon: UsersThree, label: "Refer" },
          { href: LIVE.support, icon: Headset, label: "Help" },
        ].map(({ href, icon: Icon, label }) => (
          <Link
            key={label}
            href={href}
            className="flex flex-col items-center gap-2 rounded-[14px] border border-line bg-surface py-3.5 transition-colors active:bg-raised"
          >
            <span className="grid size-11 place-items-center rounded-[12px] bg-raised text-link">
              <Icon size={22} weight="duotone" aria-hidden="true" />
            </span>
            <span className="text-[0.76rem] font-medium text-ink">{label}</span>
          </Link>
        ))}
      </nav>

      {/* Featured products */}
      <section className="mt-8" aria-label="Featured products">
        <SectionHead title="Featured" href="/marketplace" />
        <ul className="rail flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1">
          {featured.map((p) => (
            <li key={p.id} className="w-[200px] shrink-0 snap-start">
              <Link href={`/marketplace/${p.slug}`} className="block overflow-hidden rounded-[14px] border border-line bg-surface">
                <div className="relative aspect-[4/3] bg-raised">
                  <Image src={photoSrc(p.cover.photo)} alt="" fill sizes="200px" className="object-cover" />
                  {p.compareAt ? (
                    <span className="absolute left-2.5 top-2.5 rounded-[6px] bg-black/60 px-2 py-0.5 text-[0.7rem] font-medium text-white backdrop-blur">
                      {Math.round((1 - p.price / p.compareAt) * 100)}% off
                    </span>
                  ) : null}
                </div>
                <div className="p-3">
                  <p className="line-clamp-2 min-h-[2.5em] text-[0.85rem] font-medium leading-snug text-ink">{p.title}</p>
                  <p className="mt-2 font-display text-[0.95rem] font-bold tabular text-ink">{naira(p.price)}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Categories */}
      <section className="mt-7" aria-label="Categories">
        <SectionHead title="Categories" href="/marketplace" />
        <ul className="rail flex gap-2 overflow-x-auto px-5 pb-1">
          {CATEGORIES.map((c) => (
            <li key={c} className="shrink-0">
              <Link href={`/marketplace?category=${encodeURIComponent(c)}`} className="chip rounded-[10px]">
                {c}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Creators */}
      <section className="mt-7" aria-label="Top creators">
        <SectionHead title="Top creators" href={LIVE.portfolio} />
        <ul className="rail flex gap-4 overflow-x-auto px-5 pb-1">
          {creators.map((c) => (
            <li key={c.id} className="w-[68px] shrink-0 text-center">
              <a href={LIVE.portfolio} className="block">
                <span className="relative mx-auto block size-[60px] rounded-full p-[2px] ring-2 ring-link/60">
                  <Avatar creator={c} size={56} />
                </span>
                <span className="mt-1.5 flex items-center justify-center gap-0.5 truncate text-[0.72rem] text-ink">
                  {c.name.split(" ")[0]}
                  {c.verified ? <Verified className="size-3" /> : null}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Referral card */}
      <section className="mt-8 px-5" aria-label="Referrals">
        <Link href="/signup" className="beams relative block overflow-hidden rounded-[14px] border border-line bg-surface p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[0.8rem] text-ink-2">Refer and earn</p>
              <p className="mt-1 font-display text-[1.35rem] font-bold leading-tight text-ink">
                Up to <span className="text-link">30%</span> on every referral
              </p>
            </div>
            <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-raised text-link">
              <ArrowUpRight size={18} aria-hidden="true" />
            </span>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-[10px] border border-dashed border-line-strong px-4 py-3">
            <span className="font-display text-lg font-bold tracking-[0.12em] text-ink">PLUGX9</span>
            <span className="text-[0.75rem] text-ink-2">Your code</span>
          </div>
        </Link>
      </section>

      {/* Protection, grouped list */}
      <section className="mt-8 px-5" aria-label="Buyer protection">
        <h2 className="mb-3 font-display text-[1.05rem] font-bold text-ink">Buy with confidence</h2>
        <ul className="divide-y divide-line overflow-hidden rounded-[14px] border border-line bg-surface">
          {[
            { icon: Clock, t: "10-hour buyer protection", s: "Report a problem before funds release" },
            { icon: LockKey, t: "Safe delivery", s: "Only after a confirmed payment" },
            { icon: SealCheck, t: "Verified creators", s: "Trust scores from real sales" },
          ].map(({ icon: Icon, t, s }) => (
            <li key={t} className="flex items-center gap-3.5 px-4 py-3.5">
              <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-raised text-link">
                <Icon size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[0.9rem] font-medium text-ink">{t}</p>
                <p className="truncate text-[0.78rem] text-ink-2">{s}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-8 px-5 text-center text-[0.72rem] text-ink-2">
        <a href={LIVE.about} className="hover:text-ink">About</a> · <a href={LIVE.terms} className="hover:text-ink">Terms</a> ·{" "}
        <a href={LIVE.privacy} className="hover:text-ink">Privacy</a> · <a href={LIVE.support} className="hover:text-ink">Support</a>
        <br />© {new Date().getFullYear()} Plugsy. Built in Nigeria.
      </p>
    </div>
  );
}
