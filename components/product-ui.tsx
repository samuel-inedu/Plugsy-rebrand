import { SealCheck } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { photoSrc } from "@/lib/photos";
import { getCreator, naira } from "@/lib/api";
import type { Creator, CoverTone, Product } from "@/lib/types";

const SCRIM: Record<CoverTone, string> = {
  ink: "linear-gradient(to top, rgba(6,13,43,.92) 0%, rgba(6,13,43,.35) 45%, rgba(6,13,43,0) 70%)",
  blue: "linear-gradient(to top, rgba(10,72,220,.92) 0%, rgba(10,92,255,.35) 45%, rgba(10,92,255,0) 70%)",
  sky: "linear-gradient(to top, rgba(8,30,90,.88) 0%, rgba(8,30,90,.3) 45%, rgba(8,30,90,0) 70%)",
  paper: "linear-gradient(to top, rgba(6,13,43,.85) 0%, rgba(6,13,43,.25) 45%, rgba(6,13,43,0) 70%)",
};

/** Photo cover with the product's one-word title set over a brand-tinted scrim. */
export function ProductCover({
  product,
  size = "md",
  sizes = "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw",
  priority = false,
}: {
  product: Product;
  size?: "sm" | "md" | "lg";
  sizes?: string;
  priority?: boolean;
}) {
  const word = size === "lg" ? "text-[clamp(3.2rem,8vw,6rem)]" : size === "sm" ? "text-[1.6rem]" : "text-[clamp(2rem,3.6vw,2.6rem)]";
  return (
    <div className="relative isolate h-full w-full overflow-hidden bg-band">
      <Image src={photoSrc(product.cover.photo)} alt="" fill sizes={sizes} priority={priority} className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10" style={{ background: SCRIM[product.cover.tone] }} />
      <div className={`absolute inset-0 flex flex-col justify-end text-white ${size === "lg" ? "p-8 sm:p-10" : "p-5"}`}>
        <span className={`font-display font-extrabold leading-[0.92] tracking-[-0.04em] ${word}`}>{product.cover.word}</span>
        <span className="mt-2 text-[0.8rem] font-medium text-white/80">{product.format}</span>
      </div>
    </div>
  );
}

export function Avatar({ creator, size = 40, className = "" }: { creator: Creator; size?: number; className?: string }) {
  return (
    <Image
      src={photoSrc(creator.photo)}
      alt=""
      width={size}
      height={size}
      sizes={`${size * 2}px`}
      className={`shrink-0 rounded-full object-cover ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

export function Verified({ className = "" }: { className?: string }) {
  return (
    <SealCheck weight="fill" className={`shrink-0 text-link ${className}`} aria-label="Verified creator" role="img" />
  );
}

export function Price({ product, className = "" }: { product: Product; className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-2 ${className}`}>
      <span className="font-display font-bold tabular tracking-tight text-ink">{naira(product.price)}</span>
      {product.compareAt ? (
        <s className="text-sm text-ink-2 tabular" aria-label={`was ${naira(product.compareAt)}`}>
          {naira(product.compareAt)}
        </s>
      ) : null}
    </span>
  );
}

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const creator = getCreator(product.creatorId)!;
  return (
    <Link
      href={`/marketplace/${product.slug}`}
      className="lift group card flex flex-col overflow-hidden"
      data-priority={priority || undefined}
    >
      <div className="photo-zoom aspect-[4/3] rounded-t-[19px]">
        <div className="h-full">
          <ProductCover product={product} priority={priority} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[1.08rem] font-bold leading-snug tracking-[-0.015em] text-ink">{product.title}</h3>
        </div>
        <p className="flex items-center gap-1.5 text-sm text-ink-2">
          <span className="truncate">{creator.name}</span>
          {creator.verified ? <Verified className="size-4" /> : null}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <Price product={product} className="text-[1.15rem]" />
          {product.compareAt ? (
            <span className="rounded-full bg-sale-soft px-2.5 py-1 text-xs font-medium text-sale">
              {Math.round((1 - product.price / product.compareAt) * 100)}% off
            </span>
          ) : (
            <span className="text-sm text-ink-2">{product.category}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
