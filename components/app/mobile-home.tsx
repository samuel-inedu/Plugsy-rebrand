import {
  Bell,
  Briefcase,
  CaretRight,
  Headset,
  MagnifyingGlass,
  MapPin,
  ShoppingBag,
  SlidersHorizontal,
  Star,
  Storefront,
  UsersThree,
  Wallet,
} from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { featuredProducts, getCreator, LIVE, naira } from "@/lib/api";
import { creators } from "@/lib/data";
import { photoSrc } from "@/lib/photos";
import { Avatar, Verified } from "../product-ui";
import { AppGreeting } from "./app-greeting";

const SHORTCUTS = [
  { href: "/marketplace", icon: ShoppingBag, label: "Shop" },
  { href: "/signup", icon: Storefront, label: "Sell" },
  { href: LIVE.portfolio, icon: Briefcase, label: "Portfolio" },
  { href: "/signin", icon: Wallet, label: "Wallet" },
  { href: "/signup", icon: UsersThree, label: "Refer" },
  { href: LIVE.support, icon: Headset, label: "Help" },
];

function SectionHead({ title, href }: { title: string; href: string }) {
  return (
    <div className="mb-2.5 flex items-center justify-between px-4">
      <h2 className="app-title text-[0.95rem] font-semibold text-ink">{title}</h2>
      <Link href={href} className="inline-flex min-h-9 items-center gap-0.5 text-[0.78rem] text-ink">
        See all <CaretRight size={12} aria-hidden="true" />
      </Link>
    </div>
  );
}

/** Phones and tablets: Plugsy as an app. Greeting, search, one promo, six shortcuts, then featured and creators. */
export function MobileHome() {
  const featured = featuredProducts();

  return (
    <div className="min-h-svh pb-28 pt-[max(14px,env(safe-area-inset-top))]">
      {/* App bar */}
      <header className="flex items-center justify-between gap-3 px-4">
        <AppGreeting />
        <div className="flex shrink-0 items-center gap-2">
          <a href={LIVE.support} aria-label="Support" className="app-card grid size-9 place-items-center !rounded-full text-ink">
            <Headset size={17} aria-hidden="true" />
          </a>
          <Link href="/signin" aria-label="Notifications" className="app-card grid size-9 place-items-center !rounded-full text-ink">
            <Bell size={17} aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Search */}
      <form action="/marketplace" className="mt-4 flex items-center gap-2 px-4" role="search">
        <label className="relative flex-1">
          <span className="sr-only">Search Plugsy</span>
          <MagnifyingGlass size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-2" aria-hidden="true" />
          <input
            name="q"
            type="search"
            placeholder="Search products, creators..."
            className="app-card h-11 w-full pl-10 pr-3 text-[0.85rem] text-ink outline-none placeholder:text-ink-2 focus:ring-2 focus:ring-link/40"
          />
        </label>
        <Link href="/marketplace" aria-label="Browse with filters" className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-ink text-bg">
          <SlidersHorizontal size={18} aria-hidden="true" />
        </Link>
      </form>

      {/* Promo */}
      <div className="mt-4 px-4">
        <Link href="/signup" className="relative isolate flex h-[128px] flex-col justify-center overflow-hidden rounded-[16px] bg-[#0b0c10] px-4 text-white">
          <Image src={photoSrc("editing")} alt="" fill sizes="(max-width: 640px) 100vw, 600px" className="-z-10 object-cover object-[70%_40%]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,9,12,.92)_0%,rgba(8,9,12,.7)_45%,rgba(8,9,12,.15)_100%)]" />
          <p className="font-sans text-[1rem] font-semibold tracking-[-0.01em]">Build, Sell &amp; Get paid</p>
          <p className="mt-1 max-w-[200px] text-[0.72rem] leading-snug text-white/75">Open a free store and sell digital products from your phone.</p>
          <span className="mt-3 inline-flex h-7 w-fit items-center rounded-full bg-white px-3.5 text-[0.72rem] font-medium text-[#0b0c10]">Start selling</span>
        </Link>
      </div>

      {/* Six shortcuts */}
      <nav aria-label="Shortcuts" className="mt-3 grid grid-cols-3 gap-2.5 px-4">
        {SHORTCUTS.map(({ href, icon: Icon, label }) => (
          <Link key={label} href={href} className="app-card flex h-[78px] flex-col items-center justify-center gap-1.5 transition-colors active:bg-raised">
            <span className="grid size-9 place-items-center rounded-full bg-raised text-ink">
              <Icon size={18} weight="duotone" aria-hidden="true" />
            </span>
            <span className="text-[0.72rem] text-ink">{label}</span>
          </Link>
        ))}
      </nav>

      {/* Featured products */}
      <section className="mt-6" aria-label="Featured products">
        <SectionHead title="Featured products" href="/marketplace" />
        <ul className="rail flex snap-x snap-mandatory scroll-px-4 gap-2.5 overflow-x-auto px-4 pb-1">
          {featured.map((p) => {
            const c = getCreator(p.creatorId)!;
            return (
              <li key={p.id} className="w-[236px] shrink-0 snap-start">
                <Link href={`/marketplace/${p.slug}`} className="app-card block p-1.5">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] bg-raised">
                    <Image src={photoSrc(p.cover.photo)} alt="" fill sizes="236px" className="object-cover" />
                  </div>
                  <div className="px-1.5 pb-1.5 pt-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-raised px-2 py-0.5 text-[0.6rem] font-medium uppercase tracking-[0.04em] text-ink-2">{p.category}</span>
                      <span className="text-[0.85rem] font-semibold tabular text-ink">{naira(p.price)}</span>
                    </div>
                    <p className="mt-1.5 truncate text-[0.85rem] font-medium text-ink">{p.title}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-[0.7rem] text-ink-2">
                      <Avatar creator={c} size={16} />
                      <span className="truncate">{c.name}</span>
                      {c.verified ? <Verified className="size-3" /> : null}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Creators */}
      <section className="mt-6" aria-label="Top creators">
        <SectionHead title="Top creators" href={LIVE.portfolio} />
        <ul className="space-y-2 px-4">
          {creators.slice(0, 4).map((c) => (
            <li key={c.id}>
              <a href={LIVE.portfolio} className="app-card flex items-center gap-3 p-2">
                <Avatar creator={c} size={60} className="!rounded-[10px]" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate rounded-full bg-raised px-2 py-0.5 text-[0.6rem] font-medium uppercase tracking-[0.04em] text-ink-2">{c.craft}</span>
                    <span className="flex shrink-0 items-center gap-1 text-[0.7rem] text-ink">
                      <Star size={11} weight="fill" aria-hidden="true" /> {c.rating}
                      <span className="text-ink-2">({c.completedSales})</span>
                    </span>
                  </div>
                  <p className="mt-1 flex items-center gap-1 truncate text-[0.88rem] font-medium text-ink">
                    {c.name} {c.verified ? <Verified className="size-3.5" /> : null}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[0.7rem] text-ink-2">
                    <MapPin size={11} aria-hidden="true" /> {c.city}
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-8 px-4 text-center text-[0.68rem] text-ink-2">
        <a href={LIVE.about}>About</a> · <a href={LIVE.terms}>Terms</a> · <a href={LIVE.privacy}>Privacy</a> · <a href={LIVE.support}>Support</a>
        <br />© {new Date().getFullYear()} Plugsy
      </p>
    </div>
  );
}
