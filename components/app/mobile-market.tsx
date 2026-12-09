"use client";

import {
  ArrowUpRight,
  ClockCounterClockwise,
  Eye,
  EyeSlash,
  Handbag,
  MagnifyingGlass,
  Plus,
  Rows,
  SquaresFour,
  Star,
  Wallet,
  X,
} from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { getCreator, naira } from "@/lib/api";
import { photoSrc } from "@/lib/photos";
import type { Category, Product } from "@/lib/types";
import { CATEGORIES } from "@/lib/types";
import { LogoMark } from "../logo-mark";
import { ThemeToggle } from "../theme-toggle";

// Demo wallet until the real account API is wired in
const BALANCE = 48250;
const TOP_UP = 20000;

type Layout = "two" | "one";
const LAYOUT_KEY = "plugsy-market-layout";
const HIDE_KEY = "plugsy-hide-balance";

const delay = (d: number) => ({ "--d": d }) as React.CSSProperties;
const off = (p: Product) => (p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0);

/** Phones: the market tab. Wallet on top, recent activity, then the store. */
export function MobileMarket({ products }: { products: Product[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [cat, setCat] = useState<Category | "All">((params.get("category") as Category) ?? "All");
  const [hidden, setHidden] = useState(false);
  const [layout, setLayout] = useState<Layout>("two");
  const dq = useDeferredValue(q);

  useEffect(() => {
    const saved = window.localStorage.getItem(LAYOUT_KEY);
    if (saved === "one" || saved === "two") setLayout(saved);
    if (window.localStorage.getItem(HIDE_KEY) === "1") setHidden(true);
  }, []);

  function toggleHidden() {
    setHidden((h) => {
      window.localStorage.setItem(HIDE_KEY, h ? "0" : "1");
      return !h;
    });
  }

  function pickLayout(l: Layout) {
    setLayout(l);
    window.localStorage.setItem(LAYOUT_KEY, l);
  }

  const sync = (next: { q?: string; category?: string }) => {
    const sp = new URLSearchParams(params.toString());
    Object.entries(next).forEach(([k, v]) => (v && v !== "All" ? sp.set(k, v) : sp.delete(k)));
    router.replace(`${pathname}${sp.size ? `?${sp}` : ""}`, { scroll: false });
  };

  const shown = useMemo(() => {
    const needle = dq.trim().toLowerCase();
    return products.filter((p) => {
      if (cat !== "All" && p.category !== cat) return false;
      if (!needle) return true;
      const c = getCreator(p.creatorId);
      return [p.title, p.summary, p.category, c?.name ?? ""].some((s) => s.toLowerCase().includes(needle));
    });
  }, [products, dq, cat]);

  const cats = (["All", ...CATEGORIES] as const).filter((c) => c === "All" || products.some((p) => p.category === c));

  const activity = [
    { id: "a1", product: products[0], when: "Today, 09:41" },
    { id: "a2", topUp: TOP_UP, when: "Yesterday, 18:02" },
    { id: "a3", product: products[2], when: "2 Dec, 14:15" },
  ];

  return (
    <div className="pb-28 pt-[max(18px,env(safe-area-inset-top))] lg:pb-10 lg:pt-6">
      {/* Header */}
      <header className="rise flex items-center justify-between gap-3 px-[22px]">
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/" aria-label="Plugsy home" className="logo-tile grid size-10 shrink-0 place-items-center rounded-[12px]">
            <LogoMark className="h-[15px]" />
          </Link>
          <div className="min-w-0 leading-tight">
            <h1 className="sr-only">Marketplace</h1>
            <p className="text-[0.74rem] font-semibold text-ink">Wallet &amp; market</p>
            <p className="truncate text-[0.58rem] text-ink-2">Your balance and the store</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle className="!size-10 bg-surface !text-ink ring-1 ring-line" />
          <Link href="/signin" aria-label="Your library" className="grid size-10 place-items-center rounded-full bg-surface text-ink ring-1 ring-line">
            <Handbag size={18} aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Wallet card: the balance is the hero */}
      <section aria-label="Wallet" className="rise mt-5 px-[22px]" style={delay(60)}>
        <div className="feature feature-blue wallet-card relative isolate overflow-hidden rounded-[24px] px-5 pb-4 pt-[18px]">
          <div className="relative z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[0.62rem] font-medium text-white/70">
              <Wallet size={13} weight="fill" aria-hidden="true" />
              Wallet balance
            </span>
            <button
              type="button"
              onClick={toggleHidden}
              aria-pressed={hidden}
              className="inline-flex h-7 items-center gap-1.5 rounded-full bg-white/12 px-2.5 text-[0.58rem] font-semibold text-white ring-1 ring-inset ring-white/15 backdrop-blur transition-transform active:scale-95"
            >
              {hidden ? <Eye size={13} aria-hidden="true" /> : <EyeSlash size={13} aria-hidden="true" />}
              {hidden ? "Show balance" : "Hide balance"}
            </button>
          </div>

          <p className="relative z-10 mt-5 font-display text-[2.75rem] font-extrabold leading-none tracking-[-0.03em] tabular [font-stretch:115%]" aria-live="polite">
            {hidden ? (
              <span className="tracking-[0.14em]">₦••••••</span>
            ) : (
              <>
                {naira(BALANCE)}
                <span className="text-[1.25rem] tracking-normal text-white/45">.00</span>
              </>
            )}
          </p>
          <p className="relative z-10 mt-2.5 text-[0.6rem] text-white/60">
            {hidden ? (
              "Balance hidden on this device"
            ) : (
              <>
                <span className="font-semibold text-white">+{naira(TOP_UP)}</span> added this week
              </>
            )}
          </p>

          <div className="relative z-10 mt-5 flex items-center gap-1.5 border-t border-white/12 pt-3.5">
            {[
              { label: "Add money", icon: Plus, href: "/signin", main: true },
              { label: "Pay", icon: ArrowUpRight, href: "/signin" },
              { label: "History", icon: ClockCounterClockwise, href: "#activity" },
            ].map(({ label, icon: Icon, href, main }) => (
              <Link
                key={label}
                href={href}
                className={`inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[0.6rem] font-semibold transition-transform active:scale-95 ${
                  main ? "bg-white text-ink-fixed" : "bg-white/12 text-white ring-1 ring-inset ring-white/15"
                }`}
              >
                <Icon size={11} weight="bold" aria-hidden="true" />
                {label}
              </Link>
            ))}
            <span className="ml-auto text-[0.54rem] font-semibold uppercase tracking-[0.18em] text-white/45">NGN</span>
          </div>
        </div>
      </section>

      {/* Recent activity */}
      <section id="activity" aria-label="Recent activity" className="rise mt-7 scroll-mt-6 px-[22px]" style={delay(120)}>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="app-title text-[0.98rem] font-semibold tracking-[-0.015em] text-ink">Recent activity</h2>
          <Link href="/signin" className="text-[0.72rem] font-medium text-deep">See all</Link>
        </div>
        <ul className="divide-y divide-line rounded-[18px] bg-surface px-3 ring-1 ring-line">
          {activity.map((a) => (
            <li key={a.id} className="flex items-center gap-3 py-3">
              {a.product ? (
                <span className="relative size-10 shrink-0 overflow-hidden rounded-[11px] bg-raised">
                  <Image src={photoSrc(a.product.cover.photo)} alt="" fill sizes="40px" className="object-cover" />
                </span>
              ) : (
                <span className="grid size-10 shrink-0 place-items-center rounded-[11px] bg-raised text-deep">
                  <Plus size={16} weight="bold" aria-hidden="true" />
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-[0.78rem] font-semibold text-ink">{a.product ? a.product.title : "Wallet top-up"}</p>
                <p className="mt-0.5 text-[0.6rem] text-ink-2">
                  {a.product ? "Purchase" : "Bank transfer"} · {a.when}
                </p>
              </div>
              <div className="text-right">
                <p className={`text-[0.78rem] font-semibold tabular ${a.product ? "text-ink" : "text-deep"}`}>
                  {hidden ? "••••" : a.product ? `−${naira(a.product.price)}` : `+${naira(a.topUp ?? 0)}`}
                </p>
                <p className="mt-0.5 text-[0.56rem] text-ink-2">{a.product ? "Delivered" : "Completed"}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Store */}
      <section aria-label="Store" className="rise mt-8" style={delay(180)}>
        <div className="mb-3 flex items-end justify-between px-[22px]">
          <div>
            <h2 className="app-title text-[0.98rem] font-semibold tracking-[-0.015em] text-ink">Shop products</h2>
            <p className="mt-0.5 text-[0.62rem] text-ink-2" aria-live="polite">
              {shown.length} {shown.length === 1 ? "product" : "products"}
              {cat !== "All" ? ` in ${cat}` : ""}
            </p>
          </div>
          <div className="flex rounded-[12px] bg-surface p-1 ring-1 ring-line" role="group" aria-label="Layout">
            {(
              [
                ["two", SquaresFour, "Two per row"],
                ["one", Rows, "One per row"],
              ] as const
            ).map(([l, Icon, label]) => (
              <button
                key={l}
                type="button"
                aria-label={label}
                aria-pressed={layout === l}
                onClick={() => pickLayout(l)}
                className={`grid size-8 place-items-center rounded-[9px] transition-colors ${layout === l ? "bg-deep text-white" : "text-ink-2"}`}
              >
                <Icon size={16} weight={layout === l ? "fill" : "regular"} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        {/* Search scrolls away with the page */}
        <div className="px-[22px]">
          <label className="relative block">
            <span className="sr-only">Search products</span>
            <MagnifyingGlass size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-2" aria-hidden="true" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onBlur={() => sync({ q })}
              onKeyDown={(e) => e.key === "Enter" && sync({ q })}
              placeholder="Search courses, templates, creators…"
              className="h-11 w-full rounded-[12px] bg-surface pl-10 pr-10 text-[0.8rem] text-ink outline-none ring-1 ring-line placeholder:text-ink-2 focus:ring-2 focus:ring-deep/40 [&::-webkit-search-cancel-button]:hidden"
            />
            {q ? (
              <button type="button" onClick={() => (setQ(""), sync({ q: "" }))} aria-label="Clear search" className="absolute right-1 top-1/2 grid size-9 -translate-y-1/2 place-items-center text-ink-2">
                <X size={15} aria-hidden="true" />
              </button>
            ) : null}
          </label>
        </div>

        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto px-[22px] pb-1" role="group" aria-label="Filter by category">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => (setCat(c), sync({ category: c }))}
              className={`h-8 shrink-0 rounded-full px-3.5 text-[0.7rem] font-medium transition-colors ${
                cat === c ? "bg-deep text-white" : "bg-surface text-ink ring-1 ring-line"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {shown.length ? (
          <ul key={layout} className={`mt-4 grid px-[22px] ${layout === "two" ? "grid-cols-2 gap-x-3 gap-y-5 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-8" : "grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5"}`}>
            {shown.map((p, i) => (
              <li key={p.id} className="rise" style={delay(Math.min(i, 6) * 50)}>
                {layout === "two" ? <TileCard product={p} /> : <WideCard product={p} />}
              </li>
            ))}
          </ul>
        ) : (
          <div className="mx-[22px] mt-4 rounded-[18px] border border-dashed border-line-strong px-6 py-12 text-center">
            <p className="text-[0.9rem] font-semibold text-ink">Nothing matches that yet</p>
            <p className="mt-1 text-[0.68rem] text-ink-2">Try a shorter search or another category.</p>
            <button
              type="button"
              onClick={() => (setQ(""), setCat("All"), sync({ q: "", category: "All" }))}
              className="mt-4 h-9 rounded-full bg-deep px-4 text-[0.72rem] font-semibold text-white"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

/** Two per row: tall photo with the price on it, details underneath. */
function TileCard({ product: p }: { product: Product }) {
  const c = getCreator(p.creatorId)!;
  return (
    <Link href={`/marketplace/${p.slug}`} className="block transition-transform active:scale-[0.97]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-raised ring-1 ring-line">
        <Image src={photoSrc(p.cover.photo)} alt="" fill sizes="50vw" className="object-cover" />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />
        {off(p) ? (
          <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-[3px] text-[0.5rem] font-bold uppercase tracking-[0.08em] text-ink-fixed backdrop-blur">
            −{off(p)}%
          </span>
        ) : null}
        <span className="absolute bottom-2 left-2 rounded-[9px] bg-white px-2 py-1 text-[0.72rem] font-bold tabular text-ink-fixed">
          {naira(p.price)}
        </span>
      </div>
      <p className="mt-2.5 text-[0.52rem] font-semibold uppercase tracking-[0.12em] text-ink-2">{p.category}</p>
      <p className="mt-1 line-clamp-2 text-[0.8rem] font-semibold leading-snug text-ink">{p.title}</p>
      <div className="mt-1.5 flex items-center gap-1.5">
        <span className="relative size-4 shrink-0 overflow-hidden rounded-full bg-raised">
          <Image src={photoSrc(c.photo)} alt="" fill sizes="16px" className="object-cover" />
        </span>
        <span className="min-w-0 flex-1 truncate text-[0.6rem] text-ink-2">{c.name}</span>
        <span className="flex shrink-0 items-center gap-0.5 text-[0.6rem] font-semibold text-ink">
          <Star size={9} weight="fill" aria-hidden="true" />
          {c.rating.toFixed(1)}
        </span>
      </div>
    </Link>
  );
}

/** One per row: wide photo, summary and creator. */
function WideCard({ product: p }: { product: Product }) {
  const c = getCreator(p.creatorId)!;
  return (
    <Link href={`/marketplace/${p.slug}`} className="block rounded-[20px] bg-surface p-2 ring-1 ring-line transition-transform active:scale-[0.985]">
      <div className="relative aspect-[16/9] overflow-hidden rounded-[14px] bg-raised">
        <Image src={photoSrc(p.cover.photo)} alt="" fill sizes="100vw" className="object-cover" />
        {off(p) ? (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2 py-[3px] text-[0.54rem] font-bold uppercase tracking-[0.08em] text-ink-fixed backdrop-blur">
            Save {off(p)}%
          </span>
        ) : null}
      </div>
      <div className="px-2 pb-2 pt-3">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-raised px-2 py-0.5 text-[0.52rem] font-semibold uppercase tracking-[0.1em] text-ink-2">{p.category}</span>
          <span className="flex items-baseline gap-1.5">
            {p.compareAt ? <span className="text-[0.62rem] text-ink-2 line-through tabular">{naira(p.compareAt)}</span> : null}
            <span className="text-[0.95rem] font-bold tabular text-ink">{naira(p.price)}</span>
          </span>
        </div>
        <p className="mt-2 text-[0.95rem] font-semibold leading-snug text-ink">{p.title}</p>
        <p className="mt-1 line-clamp-2 text-[0.66rem] leading-relaxed text-ink-2">{p.summary}</p>
        <div className="mt-3 flex items-center gap-2 border-t border-line pt-3">
          <span className="relative size-6 shrink-0 overflow-hidden rounded-full bg-raised">
            <Image src={photoSrc(c.photo)} alt="" fill sizes="24px" className="object-cover" />
          </span>
          <span className="min-w-0 flex-1 truncate text-[0.68rem] font-medium text-ink">{c.name}</span>
          <span className="text-[0.6rem] text-ink-2">{p.format}</span>
          <span className="flex items-center gap-0.5 text-[0.62rem] font-semibold text-ink">
            <Star size={10} weight="fill" aria-hidden="true" />
            {c.rating.toFixed(1)}
          </span>
        </div>
      </div>
    </Link>
  );
}
