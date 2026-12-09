import type { Metadata } from "next";
import { SellForm } from "@/components/sell/sell-form";

export const metadata: Metadata = {
  title: "Sell",
  description: "List a digital product or a service on Plugsy.",
};

export default function SellPage() {
  return <SellForm />;
}
