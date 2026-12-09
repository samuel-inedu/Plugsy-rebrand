import { ArrowLeft, Check, Star } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AskSeller, BuyBox, CreatorCard } from "@/components/marketplace/buy-box";
import { Price, ProductCard, ProductCover, Verified } from "@/components/product-ui";
import { getCreator, getProduct, relatedProducts } from "@/lib/api";
import { products } from "@/lib/data";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const creator = getCreator(product.creatorId)!;
  const related = relatedProducts(product);

  return (
    <div className="pb-36 pt-[max(12px,env(safe-area-inset-top))] lg:pb-24 lg:pt-32">
      <div className="wrap">
        <Link href="/marketplace" className="inline-flex min-h-11 items-center gap-2 text-[0.9rem] text-ink-2 transition-colors hover:text-ink lg:text-base">
          <span className="grid size-10 place-items-center rounded-[12px] border border-line bg-surface text-ink lg:size-auto lg:border-0 lg:bg-transparent lg:text-ink-2">
            <ArrowLeft size={18} aria-hidden="true" />
          </span>
          Marketplace
        </Link>

        <div className="mt-3 grid gap-8 lg:mt-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-12">
          <div className="min-w-0">
            <div className="enter-pop aspect-[4/3] overflow-hidden rounded-[var(--radius-panel)] shadow-lift sm:aspect-[16/11]">
              <ProductCover product={product} size="lg" priority sizes="(min-width: 1024px) 700px, 100vw" />
            </div>

            <div className="mt-6 lg:mt-10">
              <p className="text-[0.8rem] text-ink-2 lg:text-sm">{product.category}</p>
              <h1 className="mt-1.5 text-[1.45rem] font-extrabold text-ink lg:mt-2 lg:text-[clamp(2.1rem,4.6vw,3.4rem)]">{product.title}</h1>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.82rem] text-ink-2 lg:mt-4 lg:gap-x-5 lg:text-[0.95rem]">
                <span className="flex items-center gap-1.5 text-ink">
                  {creator.name} {creator.verified ? <Verified className="size-[18px]" /> : null}
                </span>
                <span className="flex items-center gap-1.5">
                  <Star weight="fill" size={16} className="text-link" aria-hidden="true" /> {creator.rating} buyer rating
                </span>
                <span>{product.format}</span>
              </div>
              <p className="mt-4 max-w-2xl text-[0.98rem] leading-relaxed text-ink lg:mt-6 lg:text-[1.12rem]">{product.summary}</p>
              {product.description.map((d) => (
                <p key={d.slice(0, 20)} className="mt-3 max-w-2xl text-[0.9rem] text-ink-2 lg:mt-4 lg:text-base">{d}</p>
              ))}

              <h2 className="mt-8 text-[1.1rem] font-bold text-ink lg:mt-12 lg:text-2xl">What you get</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {product.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-[12px] border border-line bg-surface p-3.5 text-[0.9rem] lg:rounded-2xl lg:p-4 lg:text-base">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-money-soft text-money">
                      <Check size={14} weight="bold" aria-hidden="true" />
                    </span>
                    <span className="text-ink">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-12 lg:hidden">
                <CreatorCard creator={creator} />
              </div>
              <AskSeller creator={creator} />
            </div>
          </div>

          <aside className="lg:pt-0">
            <div id="buy" className="scroll-mt-4 lg:sticky lg:top-28">
              <BuyBox product={product} />
              <div className="mt-5 hidden lg:block">
                <CreatorCard creator={creator} />
              </div>
            </div>
          </aside>
        </div>

        <section className="mt-24" aria-labelledby="more-title">
          <h2 id="more-title" className="text-[clamp(1.8rem,3.6vw,2.6rem)] font-extrabold text-ink">You might also like</h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
      {/* Phones and tablets: app-style buy bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-[var(--header-bg)] px-4 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-[460px] items-center gap-3">
          <div className="min-w-0 flex-1">
            <Price product={product} className="text-[1.05rem]" />
            <p className="truncate text-[0.72rem] text-ink-2">Protected checkout · Instant delivery</p>
          </div>
          <a href="#buy" className="btn btn-primary h-11 min-h-0 rounded-[12px] px-6 text-[0.92rem]">
            Buy now
          </a>
        </div>
      </div>
    </div>
  );
}
