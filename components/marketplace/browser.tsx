"use client";

import { MagnifyingGlass, SlidersHorizontal, X } from "@phosphor-icons/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDeferredValue, useMemo, useState } from "react";
import { getCreator } from "@/lib/api";
import type { Category, Product } from "@/lib/types";
import { CATEGORIES } from "@/lib/types";
import { ProductCard } from "../product-ui";

type Sort = "popular" | "low" | "high";

export function MarketplaceBrowser({ products }: { products: Product[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [cat, setCat] = useState<Category | "All">((params.get("category") as Category) ?? "All");
  const [sort, setSort] = useState<Sort>("popular");
  const dq = useDeferredValue(q);

  const sync = (next: { q?: string; category?: string }) => {
    const sp = new URLSearchParams(params.toString());
    Object.entries(next).forEach(([k, v]) => (v && v !== "All" ? sp.set(k, v) : sp.delete(k)));
    router.replace(`${pathname}${sp.size ? `?${sp}` : ""}`, { scroll: false });
  };

  const shown = useMemo(() => {
    const needle = dq.trim().toLowerCase();
    const list = products.filter((p) => {
      if (cat !== "All" && p.category !== cat) return false;
      if (!needle) return true;
      const c = getCreator(p.creatorId);
      return [p.title, p.summary, p.category, c?.name ?? ""].some((s) => s.toLowerCase().includes(needle));
    });
    if (sort === "low") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, dq, cat, sort]);

  const counts = useMemo(() => {
    const m = new Map<string, number>();
    products.forEach((p) => m.set(p.category, (m.get(p.category) ?? 0) + 1));
    return m;
  }, [products]);

  // Only offer categories that actually have products: no empty shelves.
  const cats = (["All", ...CATEGORIES] as const).filter((c) => c === "All" || counts.get(c));

  return (
    <>
      {/* Floating search + filters, sticky under the header */}
      <div className="sticky top-0 z-30 mt-4 pt-2 lg:top-[84px] lg:mt-10 lg:pt-0">
        <div className="wrap">
          <div className="rounded-[16px] border border-line bg-[var(--header-bg)] p-2 lg:rounded-[26px] shadow-card backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <label className="relative flex-1">
                <span className="sr-only">Search products</span>
                <MagnifyingGlass size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-2" aria-hidden="true" />
                <input
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onBlur={() => sync({ q })}
                  onKeyDown={(e) => e.key === "Enter" && sync({ q })}
                  placeholder="Search courses, templates, creators"
                  className="h-11 w-full rounded-[11px] bg-raised pl-12 lg:h-12 lg:rounded-full pr-11 text-ink outline-none placeholder:text-ink-2 focus:ring-2 focus:ring-link [&::-webkit-search-cancel-button]:hidden"
                />
                {q ? (
                  <button type="button" onClick={() => (setQ(""), sync({ q: "" }))} aria-label="Clear search" className="absolute right-1.5 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-ink-2 hover:text-ink">
                    <X size={18} />
                  </button>
                ) : null}
              </label>
              <label className="relative hidden sm:block">
                <span className="sr-only">Sort products</span>
                <SlidersHorizontal size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-2" aria-hidden="true" />
                <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="h-12 cursor-pointer appearance-none rounded-full bg-raised pl-11 pr-5 text-[0.95rem] text-ink outline-none focus:ring-2 focus:ring-link">
                  <option value="popular">Most popular</option>
                  <option value="low">Price: low to high</option>
                  <option value="high">Price: high to low</option>
                </select>
              </label>
            </div>
            <div className="rail -mx-2 mt-2 flex gap-2 overflow-x-auto px-2 pb-0.5" role="group" aria-label="Filter by category">
              {cats.map((c) => (
                <button key={c} type="button" className="chip rounded-[10px] lg:rounded-full" aria-pressed={cat === c} onClick={() => (setCat(c), sync({ category: c }))}>
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="wrap mt-10">
        <p className="text-sm text-ink-2" aria-live="polite">
          {shown.length} {shown.length === 1 ? "product" : "products"}
          {cat !== "All" ? ` in ${cat}` : ""}
          {dq ? ` matching "${dq}"` : ""}
        </p>
        {shown.length ? (
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p, i) => (
              <ProductCard key={p.id} product={p} priority={i < 3} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-[var(--radius-panel)] border border-dashed border-line-strong px-6 py-20 text-center">
            <p className="font-display text-2xl font-bold text-ink">Nothing matches that yet</p>
            <p className="mx-auto mt-2 max-w-sm text-ink-2">Try a shorter search or another category.</p>
            <button type="button" className="btn btn-soft mt-6" onClick={() => (setQ(""), setCat("All"), sync({ q: "", category: "All" }))}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}
