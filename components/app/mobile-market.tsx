"use client";

import { ArrowRight, Bell, MagnifyingGlass, ShieldCheck, SortAscending, X } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { getCreator, naira } from "@/lib/api";
import { photoSrc } from "@/lib/photos";
import { CATEGORIES, type Category, type Product } from "@/lib/types";
import { Avatar, Verified } from "../product-ui";
import { AppGreeting } from "./app-greeting";

type Sort = "popular" | "low" | "high";

/** Phones and tablets: the marketplace as a banking-style screen. One feature card, then a clean ledger of products. */
export function MobileMarket({ products }: { products: Product[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [cat, setCat] = useState<Category | "All">((params.get("category") as Category) || "All");
  const [sort, setSort] = useState<Sort>("popular");

  const cats = useMemo(() => (["All", ...CATEGORIES] as const).filter((c) => c === "All" || products.some((p) => p.category === c)), [products]);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const out = products.filter((p) => {
      if (cat !== "All" && p.category !== cat) return false;
      if (!needle) return true;
      const c = getCreator(p.creatorId);
      return [p.title, p.category, c?.name ?? ""].some((t) => t.toLowerCase().includes(needle));
    });
    if (sort === "low") out.sort((a, b) => a.price - b.price);
    if (sort === "high") out.sort((a, b) => b.price - a.price);
    return out;
  }, [products, q, cat, sort]);

  const pick = products.find((p) => p.featured && p.compareAt) ?? products[0];
  const pickCreator = getCreator(pick.creatorId)!;
  const showPick = cat === "All" && !q.trim();

  const choose = (c: Category | "All") => {
    setCat(c);
    router.replace(c === "All" ? "/marketplace" : `/marketplace?category=${encodeURIComponent(c)}`, { scroll: false });
  };

  return (
    <div className="min-h-svh pb-28 pt-[max(14px,env(safe-area-inset-top))]">
      <header className="flex items-center justify-between gap-3 px-4">
        <AppGreeting subtitle="Find something worth buying" />
        <Link href="/signin" aria-label="Notifications" className="app-card grid size-9 shrink-0 place-items-center !rounded-full text-ink">
          <Bell size={17} aria-hidden="true" />
        </Link>
      </header>

      <h1 className="mt-5 px-4 app-title text-[1.15rem] font-semibold text-ink">Marketplace</h1>

      {/* Search + sort */}
      <div className="mt-3 flex items-center gap-2 px-4">
        <label className="relative flex-1">
          <span className="sr-only">Search products</span>
          <MagnifyingGlass size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-2" aria-hidden="true" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products, creators..."
            className="app-card h-11 w-full pl-10 pr-10 text-[0.85rem] text-ink outline-none placeholder:text-ink-2 focus:ring-2 focus:ring-link/40 [&::-webkit-search-cancel-button]:hidden"
          />
          {q ? (
            <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="absolute right-1 top-1/2 grid size-9 -translate-y-1/2 place-items-center text-ink-2">
              <X size={15} />
            </button>
          ) : null}
        </label>
        <label className="relative grid size-11 shrink-0 place-items-center rounded-[12px] bg-ink text-bg">
          <span className="sr-only">Sort products</span>
          <SortAscending size={18} aria-hidden="true" />
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="absolute inset-0 cursor-pointer opacity-0">
            <option value="popular">Most popular</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </label>
      </div>

      {/* Categories */}
      <div className="rail mt-3 flex gap-2 overflow-x-auto px-4 pb-0.5" role="group" aria-label="Filter by category">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => choose(c)}
            className={`h-8 shrink-0 rounded-full px-3.5 text-[0.75rem] transition-colors ${cat === c ? "bg-ink font-medium text-bg" : "app-card !rounded-full text-ink"}`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Feature card, styled like a bank's balance card */}
      {showPick ? (
        <div className="mt-4 px-4">
          <Link href={`/marketplace/${pick.slug}`} className="relative isolate block overflow-hidden rounded-[16px] bg-[#0b0c10] p-4 text-white ring-1 ring-white/5">
            <div className="absolute -right-10 -top-16 -z-10 size-48 rounded-full bg-[radial-gradient(circle,rgba(58,107,255,.35),transparent_70%)]" />
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[0.68rem] uppercase tracking-[0.08em] text-white/55">Deal of the week</p>
                <p className="mt-1.5 truncate text-[0.92rem] font-medium">{pick.title}</p>
              </div>
              <div className="relative size-14 shrink-0 overflow-hidden rounded-[10px]">
                <Image src={photoSrc(pick.cover.photo)} alt="" fill sizes="56px" className="object-cover" />
              </div>
            </div>
            <p className="mt-3 flex items-baseline gap-2">
              <span className="font-sans text-[1.6rem] font-semibold tracking-[-0.02em] tabular">{naira(pick.price)}</span>
              {pick.compareAt ? <span className="text-[0.78rem] text-white/45 line-through tabular">{naira(pick.compareAt)}</span> : null}
            </p>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
              <span className="flex min-w-0 items-center gap-2 text-[0.72rem] text-white/75">
                <Avatar creator={pickCreator} size={20} />
                <span className="truncate">{pickCreator.name}</span>
              </span>
              <span className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full bg-white px-3 text-[0.72rem] font-medium text-[#0b0c10]">
                View <ArrowRight size={12} aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>
      ) : null}

      {/* Ledger */}
      <section className="mt-5 px-4" aria-label="Products">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="app-title text-[0.9rem] font-semibold text-ink">{cat === "All" ? "All products" : cat}</h2>
          <span className="text-[0.72rem] text-ink-2" aria-live="polite">
            {list.length} {list.length === 1 ? "item" : "items"}
          </span>
        </div>

        {list.length ? (
          <ul className="app-card divide-y divide-line overflow-hidden">
            {list.map((p) => {
              const c = getCreator(p.creatorId)!;
              const off = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
              return (
                <li key={p.id}>
                  <Link href={`/marketplace/${p.slug}`} className="flex items-center gap-3 px-3 py-3 transition-colors active:bg-raised">
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-[10px] bg-raised">
                      <Image src={photoSrc(p.cover.photo)} alt="" fill sizes="48px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[0.85rem] font-medium text-ink">{p.title}</p>
                      <p className="mt-0.5 flex items-center gap-1 truncate text-[0.7rem] text-ink-2">
                        {c.name} {c.verified ? <Verified className="size-3" /> : null}
                        <span aria-hidden="true">·</span> {p.category}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-[0.85rem] font-semibold tabular text-ink">{naira(p.price)}</p>
                      {off ? <p className="mt-0.5 text-[0.68rem] font-medium text-money">−{off}%</p> : null}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="app-card px-4 py-10 text-center">
            <p className="text-[0.85rem] font-medium text-ink">Nothing matches that yet</p>
            <p className="mt-1 text-[0.75rem] text-ink-2">Try another word or category.</p>
          </div>
        )}

        <p className="mt-4 flex items-center justify-center gap-1.5 text-[0.7rem] text-ink-2">
          <ShieldCheck size={13} aria-hidden="true" /> Every purchase has 10-hour buyer protection
        </p>
      </section>
    </div>
  );
}
