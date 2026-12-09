"use client";

import { BookmarkSimple, MapPin, SealCheck, Star } from "@phosphor-icons/react";
import Image from "next/image";
import { useState } from "react";
import { creators } from "@/lib/data";
import { photoSrc } from "@/lib/photos";

const PORTFOLIO = "https://www.plugsy.ng/portfolio";
const CHIPS = ["All", ...Array.from(new Set(creators.map((c) => c.craft)))];

/** Creators as a list: filter chips that scroll sideways, then compact rows. */
export function CreatorList() {
  const [chip, setChip] = useState("All");
  const [saved, setSaved] = useState<string[]>([]);
  const rows = creators.filter((c) => chip === "All" || c.craft === chip).slice(0, 4);

  return (
    <section aria-label="Top creators">
      <div className="mb-3 flex items-center justify-between px-[22px]">
        <h2 className="app-title text-[0.98rem] font-semibold tracking-[-0.015em] text-ink">Top creators</h2>
        <a href={PORTFOLIO} className="text-[0.72rem] font-medium text-deep">See all</a>
      </div>

      <div className="no-scrollbar flex gap-2 overflow-x-auto px-[22px] pb-1" role="tablist" aria-label="Filter creators">
        {CHIPS.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={chip === c}
            onClick={() => setChip(c)}
            className={`h-8 shrink-0 rounded-full px-3.5 text-[0.7rem] font-medium transition-colors ${
              chip === c ? "bg-deep text-white" : "bg-surface text-ink ring-1 ring-line"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="mt-3 space-y-2.5 px-[22px] lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0">
        {rows.map((c, i) => {
          const on = saved.includes(c.id);
          return (
            <li key={c.id} className="rise flex items-center gap-3 rounded-[16px] bg-surface p-2.5 ring-1 ring-line" style={{ "--d": i * 60 } as React.CSSProperties}>
              <a href={PORTFOLIO} className="relative size-[64px] shrink-0 overflow-hidden rounded-[12px] bg-raised">
                <Image src={photoSrc(c.photo)} alt="" fill sizes="64px" className="object-cover" />
              </a>
              <a href={PORTFOLIO} className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate rounded-full bg-raised px-2 py-0.5 text-[0.52rem] font-semibold uppercase tracking-[0.1em] text-ink-2">{c.craft}</span>
                  <span className="flex shrink-0 items-center gap-0.5 text-[0.66rem] font-semibold text-ink">
                    <Star size={11} weight="fill" className="text-ink" aria-hidden="true" />
                    {c.rating.toFixed(1)}
                    <span className="font-normal text-ink-2">({c.completedSales})</span>
                  </span>
                </div>
                <p className="mt-1.5 flex items-center gap-1 truncate text-[0.88rem] font-semibold text-ink">
                  {c.name}
                  {c.verified ? <SealCheck size={14} weight="fill" className="shrink-0 text-deep" aria-label="Verified" /> : null}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-[0.64rem] text-ink-2">
                  <MapPin size={11} aria-hidden="true" /> {c.city} · {c.followers.toLocaleString()} followers
                </p>
              </a>
              <button
                type="button"
                aria-label={on ? `Remove ${c.name} from saved` : `Save ${c.name}`}
                aria-pressed={on}
                onClick={() => setSaved((s) => (on ? s.filter((x) => x !== c.id) : [...s, c.id]))}
                className={`grid size-8 shrink-0 place-items-center self-end rounded-[10px] ring-1 ring-line transition-colors active:scale-90 ${on ? "bg-deep text-white" : "text-ink-2"}`}
              >
                <BookmarkSimple size={14} weight={on ? "fill" : "regular"} aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
