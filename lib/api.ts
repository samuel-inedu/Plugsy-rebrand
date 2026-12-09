// The one file to replace when connecting the real Plugsy backend.
// Every page reads data through these functions only.
import { creators, products } from "./data";
import type { Category, Creator, Product } from "./types";
import { MARKETPLACE_FEE_RATE } from "./types";

export const LIVE = {
  register: "https://www.plugsy.ng/register",
  login: "https://www.plugsy.ng/login",
  portfolio: "https://www.plugsy.ng/portfolio",
  about: "https://www.plugsy.ng/about",
  support: "https://www.plugsy.ng/chat",
  terms: "https://www.plugsy.ng/terms",
  privacy: "https://www.plugsy.ng/privacy",
  policy: "https://www.plugsy.ng/marketplace/policy",
  instagram: "https://instagram.com/plugsyng",
} as const;

export function listProducts(filter?: { category?: Category | "All"; q?: string }): Product[] {
  const q = filter?.q?.trim().toLowerCase();
  return products.filter((p) => {
    if (filter?.category && filter.category !== "All" && p.category !== filter.category) return false;
    if (!q) return true;
    const creator = getCreator(p.creatorId);
    return [p.title, p.summary, p.category, creator?.name ?? ""].some((s) => s.toLowerCase().includes(q));
  });
}

export function featuredProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCreator(id: string): Creator | undefined {
  return creators.find((c) => c.id === id);
}

export function relatedProducts(product: Product, limit = 3): Product[] {
  const same = products.filter((p) => p.id !== product.id && p.category === product.category);
  const rest = products.filter((p) => p.id !== product.id && p.category !== product.category);
  return [...same, ...rest].slice(0, limit);
}

export function priceBreakdown(price: number) {
  const fee = Math.round(price * MARKETPLACE_FEE_RATE);
  return { price, fee, total: price + fee };
}

export function naira(amount: number, opts: { kobo?: boolean } = {}) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: opts.kobo ? 2 : 0,
    maximumFractionDigits: opts.kobo ? 2 : 0,
  }).format(amount);
}

export function compact(n: number) {
  return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);
}
