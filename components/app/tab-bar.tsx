"use client";

import { House, PlusCircle, Storefront, UserCircle, UserSquare } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LIVE } from "@/lib/api";

const TABS = [
  { href: "/", label: "Home", icon: House, match: (p: string) => p === "/" },
  { href: "/marketplace", label: "Market", icon: Storefront, match: (p: string) => p === "/marketplace" },
  { href: "/signup", label: "Sell", icon: PlusCircle, match: () => false },
  { href: LIVE.portfolio, label: "Portfolio", icon: UserSquare, match: () => false },
  { href: "/signin", label: "Account", icon: UserCircle, match: () => false },
];

/** Phones and tablets: a flat app tab bar. Hidden on product pages, which show a buy bar. */
export function TabBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/marketplace/")) return null;

  return (
    <nav aria-label="App" className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="mx-auto flex h-[60px] max-w-[560px]">
        {TABS.map((t) => {
          const on = t.match(pathname);
          return (
            <Link
              key={t.label}
              href={t.href}
              aria-current={on ? "page" : undefined}
              className={`flex flex-1 flex-col items-center justify-center gap-1 text-[0.66rem] transition-colors ${on ? "font-medium text-ink" : "text-ink-2"}`}
            >
              <t.icon size={21} weight={on ? "fill" : "regular"} aria-hidden="true" />
              {t.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
