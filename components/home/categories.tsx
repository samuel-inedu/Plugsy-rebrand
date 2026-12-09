"use client";

import {
  ArrowUpRight,
  Article,
  Camera,
  Code,
  Cube,
  FilmSlate,
  Layout,
  Megaphone,
  PenNib,
  Robot,
  ShieldCheck,
  type Icon,
} from "@phosphor-icons/react";
import Image from "next/image";
import { useState } from "react";
import { LIVE } from "@/lib/api";
import { type PhotoKey, photoSrc } from "@/lib/photos";

const CATS: { name: string; photo: PhotoKey; icon: Icon }[] = [
  { name: "Graphic design", photo: "swatches", icon: PenNib },
  { name: "Video editing and motion", photo: "editingDark", icon: FilmSlate },
  { name: "Web development", photo: "codeNight", icon: Code },
  { name: "UI/UX design", photo: "uiScreen", icon: Layout },
  { name: "Writing and copywriting", photo: "writing", icon: Article },
  { name: "Digital marketing", photo: "laptopWindow", icon: Megaphone },
  { name: "Photography and video", photo: "photographer", icon: Camera },
  { name: "AI automation and prompts", photo: "laptopSofa", icon: Robot },
  { name: "Cybersecurity", photo: "headphones", icon: ShieldCheck },
  { name: "3D, animation and VFX", photo: "adobe", icon: Cube },
];

/** One index on every screen: pick a craft and its photograph develops in the panel. */
export function Categories() {
  const [active, setActive] = useState(0);
  const current = CATS[active];

  return (
    <section className="section" aria-labelledby="cat-title">
      <div className="wrap">
        <h2 id="cat-title" className="max-w-2xl text-[clamp(2.1rem,4.6vw,3.6rem)] font-extrabold text-ink">
          Whatever you create, there&apos;s a place for it.
        </h2>
        <p className="mt-5 max-w-xl text-lg text-ink-2">Ten creative categories for your portfolio, so clients find exactly the kind of work they need.</p>

        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          {/* Photo panel: first on phones, right-hand and sticky on desktop */}
          <div className="relative lg:order-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-panel)] bg-raised shadow-lift lg:sticky lg:top-28 lg:aspect-[4/5]">
              {CATS.map((c, i) => (
                <div
                  key={c.name}
                  className="absolute inset-0 transition-[opacity,transform] duration-700 ease-[var(--ease-out)]"
                  style={{ opacity: active === i ? 1 : 0, transform: active === i ? "scale(1)" : "scale(1.06)" }}
                  aria-hidden={active !== i}
                >
                  <Image src={photoSrc(c.photo)} alt="" fill sizes="(min-width:1024px) 480px, 100vw" className="object-cover" loading={i < 2 ? "eager" : "lazy"} />
                </div>
              ))}
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(6,9,20,.82),rgba(6,9,20,0)_55%)]" />
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-7">
                <p className="font-display text-xl font-bold text-white sm:text-2xl" aria-live="polite">{current.name}</p>
                <a href={LIVE.portfolio} className="btn btn-sm shrink-0 bg-white text-[#0a0f24] hover:bg-white/90">
                  Explore <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <ul className="grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:order-1 lg:grid-cols-1" role="list">
            {CATS.map((c, i) => {
              const on = active === i;
              return (
                <li key={c.name} className="border-b border-line sm:odd:border-r sm:odd:pr-4 sm:even:pl-4 lg:odd:border-r-0 lg:odd:pr-0 lg:even:pl-0">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={on}
                    className="group flex w-full items-center gap-3.5 py-3 text-left lg:py-3.5"
                  >
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-xl transition-colors duration-300 ${
                        on ? "bg-primary text-on-primary" : "bg-raised text-link"
                      }`}
                    >
                      <c.icon size={20} aria-hidden="true" />
                    </span>
                    <span
                      className={`flex-1 font-display text-[1.05rem] font-bold tracking-[-0.02em] transition-[color,transform] duration-300 ease-[var(--ease-out)] lg:text-[1.45rem] ${
                        on ? "text-ink lg:translate-x-1" : "text-ink-2"
                      }`}
                    >
                      {c.name}
                    </span>
                    <ArrowUpRight
                      size={20}
                      aria-hidden="true"
                      className={`shrink-0 text-link transition-[opacity,transform] duration-300 ${on ? "opacity-100" : "-translate-x-1 opacity-0"}`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
