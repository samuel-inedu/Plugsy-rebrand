import { Bell, Briefcase, CaretRight, MagnifyingGlass, Medal, SlidersHorizontal, Star, UsersThree, Wallet } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { getCreator, LIVE, listProducts, naira } from "@/lib/api";
import { photoSrc } from "@/lib/photos";
import { LogoMark } from "../logo-mark";
import { ThemeToggle } from "../theme-toggle";
import { OneLinkIcon } from "./app-icons";
import { CreatorList } from "./creator-list";
import { FeatureCarousel } from "./feature-carousel";
import { ReferralTicket } from "./referral-ticket";

const TRAY = [
  { href: "/signin", icon: Wallet, label: "Wallet" },
  { href: LIVE.portfolio, icon: Briefcase, label: "Portfolio" },
  { href: "/signup", icon: OneLinkIcon, label: "One-link" },
  { href: "/signin", icon: Medal, label: "Medals" },
  { href: "#referral", icon: UsersThree, label: "Referral" },
];

const delay = (d: number) => ({ "--d": d }) as React.CSSProperties;

/** Phones and tablets: Plugsy as an app. */
export function MobileHome() {
  const featured = listProducts().slice(0, 6);

  return (
    <div className="pb-28 pt-[max(18px,env(safe-area-inset-top))] lg:pb-16 lg:pt-8">
      {/* Greeting */}
      <header className="rise flex items-center justify-between gap-3 px-[22px]">
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/" aria-label="Plugsy home" className="logo-tile grid size-10 shrink-0 place-items-center rounded-[12px] lg:hidden">
            <LogoMark className="h-[15px]" />
          </Link>
          <div className="min-w-0 leading-tight">
            <p className="text-[0.86rem] font-semibold text-ink lg:text-[1.5rem] lg:tracking-[-0.02em]">Hello, there</p>
            <p className="truncate text-[0.64rem] text-ink-2 lg:mt-1 lg:text-[0.9rem]">What would you like to do today?</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <ThemeToggle className="!size-10 bg-surface !text-ink ring-1 ring-line" />
          <Link href="/signin" aria-label="Notifications" className="relative grid size-10 place-items-center rounded-full bg-surface text-ink ring-1 ring-line">
            <Bell size={18} aria-hidden="true" />
            <span className="absolute right-[10px] top-[10px] size-[7px] rounded-full bg-pop ring-2 ring-surface" />
          </Link>
        </div>
      </header>

      {/* Search */}
      <form action="/marketplace" role="search" className="rise mt-5 flex gap-2.5 px-[22px]" style={delay(60)}>
        <label className="relative flex-1">
          <span className="sr-only">Search products and creators</span>
          <MagnifyingGlass size={17} className="pointer-events-none absolute left-3.5 lg:left-4.5 top-1/2 -translate-y-1/2 text-ink-2" aria-hidden="true" />
          <input
            name="q"
            type="search"
            placeholder="Search products, creators…"
            className="h-11 w-full rounded-[12px] bg-surface pl-10 lg:h-14 lg:rounded-[16px] lg:pl-12 lg:text-[0.95rem] pr-4 text-[0.8rem] text-ink outline-none ring-1 ring-line placeholder:text-ink-2 focus:ring-2 focus:ring-deep/40 [&::-webkit-search-cancel-button]:hidden"
          />
        </label>
        <Link href="/marketplace" aria-label="Filters" className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-deep text-white lg:size-14 lg:rounded-[16px]">
          <SlidersHorizontal size={18} weight="bold" aria-hidden="true" />
        </Link>
      </form>

      <div className="rise mt-6" style={delay(120)}>
        <FeatureCarousel />
      </div>

      {/* Shortcuts */}
      <nav aria-label="Shortcuts" className="rise mt-6 px-[22px] lg:mt-8" style={delay(180)}>
        <ul className="tray grid grid-cols-5 rounded-[18px] px-1 py-2 lg:rounded-[22px] lg:py-5">
          {TRAY.map(({ href, icon: Icon, label }) => (
            <li key={label}>
              <Link href={href} className="flex flex-col items-center gap-1.5 py-0.5 transition-transform active:scale-95 lg:gap-2.5">
                <span className="tray-tile grid size-9 place-items-center rounded-[11px] lg:size-13 lg:rounded-[15px]">
                  <Icon size={17} className="lg:size-6" weight="fill" aria-hidden="true" />
                </span>
                <span className="tray-label text-[0.56rem] font-medium lg:text-[0.8rem]">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Featured products */}
      <section className="rise mt-8 lg:mt-12" style={delay(220)} aria-label="Featured products">
        <div className="mb-3 flex items-center justify-between px-[22px]">
          <h2 className="app-title text-[0.98rem] font-semibold tracking-[-0.015em] text-ink lg:text-[1.35rem]">Featured products</h2>
          <Link href="/marketplace" className="inline-flex items-center gap-0.5 text-[0.72rem] font-medium text-deep">
            See all <CaretRight size={11} weight="bold" aria-hidden="true" />
          </Link>
        </div>
        <ul className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-[22px] px-[22px] pb-1 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible">
          {featured.map((p) => {
            const c = getCreator(p.creatorId)!;
            return (
              <li key={p.id} className="w-[236px] shrink-0 snap-start lg:w-auto">
                <Link href={`/marketplace/${p.slug}`} className="block rounded-[18px] bg-surface p-2 ring-1 ring-line transition-transform active:scale-[0.98]">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[13px] bg-raised">
                    <Image src={photoSrc(p.cover.photo)} alt="" fill sizes="(min-width: 1024px) 380px, 236px" className="object-cover" />
                    {p.compareAt ? (
                      <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-[3px] text-[0.54rem] font-bold uppercase tracking-[0.08em] text-ink-fixed backdrop-blur">
                        Save {Math.round((1 - p.price / p.compareAt) * 100)}%
                      </span>
                    ) : null}
                  </div>
                  <div className="px-1.5 pb-1.5 pt-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-raised px-2 py-0.5 text-[0.52rem] font-semibold uppercase tracking-[0.1em] text-ink-2">{p.category}</span>
                      <span className="text-[0.86rem] font-bold tabular text-ink">{naira(p.price)}</span>
                    </div>
                    <p className="mt-2 truncate text-[0.84rem] font-semibold text-ink">{p.title}</p>
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <p className="truncate text-[0.64rem] text-ink-2">
                        {p.format} · {c.name}
                      </p>
                      <span className="flex shrink-0 items-center gap-0.5 text-[0.62rem] font-semibold text-ink">
                        <Star size={10} weight="fill" className="text-ink" aria-hidden="true" />
                        {c.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="rise mt-8 lg:mt-12" style={delay(260)}>
        <ReferralTicket />
      </div>

      <div className="mt-8 lg:mt-12">
        <CreatorList />
      </div>

      <p className="mt-9 px-[22px] text-center text-[0.6rem] leading-relaxed text-ink-2">
        <a href={LIVE.about}>About</a> · <a href={LIVE.terms}>Terms</a> · <a href={LIVE.privacy}>Privacy</a> · <a href={LIVE.support}>Support</a>
        <br />© {new Date().getFullYear()} Plugsy
      </p>
    </div>
  );
}
