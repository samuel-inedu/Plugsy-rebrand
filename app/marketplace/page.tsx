import type { Metadata } from "next";
import { Suspense } from "react";
import { MobileMarket } from "@/components/app/mobile-market";
import { MarketplaceBrowser } from "@/components/marketplace/browser";
import { listProducts } from "@/lib/api";

export const metadata: Metadata = {
  title: "Marketplace",
  description: "Courses, ebooks, templates and creator tools from verified Plugsy creators. Clear naira prices, protected checkout and delivery to your library.",
};

export default function MarketplacePage() {
  const products = listProducts();
  return (
    <>
      {/* Phones and tablets: wallet + market */}
      <div className="lg:hidden">
        <Suspense>
          <MobileMarket products={products} />
        </Suspense>
      </div>
      {/* Desktop: unchanged */}
      <div className="hidden pb-24 pt-36 lg:block">
        <div className="wrap">
          <h1 className="max-w-3xl text-[clamp(2.4rem,5.6vw,4.4rem)] font-extrabold text-ink">Digital products from Plugsy creators</h1>
          <p className="mt-5 max-w-xl text-lg text-ink-2">Clear prices, protected checkout and instant delivery to your library.</p>
        </div>
        <Suspense>
          <MarketplaceBrowser products={products} />
        </Suspense>
      </div>
    </>
  );
}
