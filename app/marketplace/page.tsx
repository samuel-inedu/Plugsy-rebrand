import type { Metadata } from "next";
import { Suspense } from "react";
import { MobileMarket } from "@/components/app/mobile-market";
import { listProducts } from "@/lib/api";

export const metadata: Metadata = {
  title: "Marketplace",
  description: "Courses, ebooks, templates and creator tools from verified Plugsy creators. Clear naira prices, protected checkout and delivery to your library.",
};

export default function MarketplacePage() {
  const products = listProducts();
  return (
    <Suspense>
      <MobileMarket products={products} />
    </Suspense>
  );
}
