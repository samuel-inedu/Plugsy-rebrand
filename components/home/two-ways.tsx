import { ArrowRight, CheckCircle, Eye, HandsClapping, Heart } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { photoSrc } from "@/lib/photos";
import { featuredProducts, getCreator, LIVE, naira } from "@/lib/api";
import { ProductCover, Verified } from "../product-ui";

export function TwoWays() {
  const picks = featuredProducts().slice(0, 2);
  return (
    <section className="section" aria-labelledby="two-ways-title">
      <div className="wrap">
        <h2 id="two-ways-title" className="max-w-2xl text-[clamp(2.1rem,4.6vw,3.6rem)] font-extrabold text-ink">
          One account. Two ways to grow.
        </h2>
        <p className="mt-5 max-w-xl text-lg text-ink-2">Sell digital products, show the work that gets you hired, or do both from the same place.</p>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {/* Marketplace */}
          <article className="card flex flex-col overflow-hidden rounded-[var(--radius-panel)]">
            <div className="p-7 sm:p-10">
              <h3 className="text-[1.65rem] font-bold text-ink sm:text-[1.9rem]">A marketplace for digital products</h3>
              <p className="mt-3 max-w-md text-ink-2">
                Courses, ebooks, templates and tools from verified creators, with clear naira prices and protected checkout. Everything you buy is saved to your library.
              </p>
              <Link href="/marketplace" className="link mt-6 inline-flex items-center gap-2">
                Browse the marketplace <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div className="relative mt-auto grid grid-cols-2 gap-4 bg-raised px-7 pb-8 pt-8 sm:px-10" aria-hidden="true">
              {picks.map((p) => {
                const c = getCreator(p.creatorId)!;
                return (
                  <div key={p.id} className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
                    <div className="aspect-[4/3]"><ProductCover product={p} size="sm" /></div>
                    <div className="p-3.5">
                      <p className="truncate text-[0.92rem] font-semibold text-ink">{p.title}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-2">{c.name} {c.verified ? <Verified className="size-3.5" /> : null}</p>
                      <p className="mt-2 font-display font-bold tabular text-ink">{naira(p.price)}</p>
                    </div>
                  </div>
                );
              })}
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-4 py-2.5 text-sm text-bg shadow-lift">
                <CheckCircle weight="fill" size={18} className="text-money" /> Saved to your library
              </div>
            </div>
          </article>

          {/* Portfolio */}
          <article className="card flex flex-col overflow-hidden rounded-[var(--radius-panel)]">
            <div className="p-7 sm:p-10">
              <h3 className="text-[1.65rem] font-bold text-ink sm:text-[1.9rem]">A portfolio that gets you hired</h3>
              <p className="mt-3 max-w-md text-ink-2">
                One link for your best design, video, code, photography or writing. Clients react to your pieces, and you see exactly what&apos;s landing.
              </p>
              <a href={LIVE.portfolio} className="link mt-6 inline-flex items-center gap-2">
                Build your portfolio <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
            <div className="mt-auto bg-raised px-7 pb-8 pt-8 sm:px-10" aria-hidden="true">
              <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
                <div className="mesh h-16" />
                <div className="flex items-end gap-3 px-4">
                  <Image src={photoSrc("halima")} alt="" width={56} height={56} sizes="112px" className="-mt-7 size-14 rounded-full border-4 border-surface object-cover" />
                  <div className="pb-1">
                    <p className="font-display font-bold leading-tight text-ink">Halima Sani</p>
                    <p className="text-xs text-ink-2">plugsy.ng/halimabuilds</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 p-4">
                  {(["uiScreen", "adobe", "swatches"] as const).map((k) => (
                    <div key={k} className="relative aspect-[4/5] overflow-hidden rounded-xl bg-raised">
                      <Image src={photoSrc(k)} alt="" fill sizes="(min-width:1024px) 160px, 30vw" className="object-cover" />
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-5 border-t border-line px-4 py-3 text-sm text-ink-2">
                  <span className="flex items-center gap-1.5"><Heart weight="fill" className="text-link" size={16} /> 1.2k</span>
                  <span className="flex items-center gap-1.5"><HandsClapping weight="fill" className="text-link" size={16} /> 380</span>
                  <span className="ml-auto flex items-center gap-1.5"><Eye size={16} /> 6.4k views this month</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
