import type { Metadata } from "next";
import { Suspense } from "react";
import { MarketplaceBrowser } from "@/components/marketplace/browser";
import { listProducts } from "@/lib/api";

export const metadata: Metadata = {
  title: "Marketplace",
  description: "Courses, ebooks, templates and creator tools from verified Plugsy creators. Clear naira prices, protected checkout and delivery to your library.",
};

export default function MarketplacePage() {
  const products = listProducts();
  return (
    <div className="pb-32 pt-[max(18px,env(safe-area-inset-top))] lg:pb-24 lg:pt-36">
      <div className="wrap">
        <h1 className="max-w-3xl text-[1.35rem] font-extrabold text-ink lg:text-[clamp(2.4rem,5.6vw,4.4rem)]">Digital products from Plugsy creators</h1>
        <p className="mt-1.5 max-w-xl text-[0.85rem] text-ink-2 lg:mt-5 lg:text-lg">Clear prices, protected checkout and instant delivery to your library.</p>
      </div>
      <Suspense>
        <MarketplaceBrowser products={products} />
      </Suspense>
    </div>
  );
}
