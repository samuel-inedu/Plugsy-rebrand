"use client";

import { House, Plus, Storefront, UserCircle, UserSquare } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LIVE } from "@/lib/api";

const TABS = [
  { href: "/", label: "Home", icon: House, match: (p: string) => p === "/" },
  { href: "/marketplace", label: "Market", icon: Storefront, match: (p: string) => p === "/marketplace" },
  { href: LIVE.portfolio, label: "Portfolio", icon: UserSquare, match: () => false },
  { href: "/signin", label: "Account", icon: UserCircle, match: (p: string) => p === "/signin" },
];

/** Phones and tablets: an app tab bar with a glowing centre "Sell" action. Hidden on product pages, which show a buy bar. */
export function TabBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/marketplace/")) return null;

  const tab = (t: (typeof TABS)[number]) => {
    const on = t.match(pathname);
    return (
      <Link
        key={t.label}
        href={t.href}
        aria-current={on ? "page" : undefined}
        className={`flex min-h-12 flex-1 flex-col items-center justify-center gap-1 text-[0.68rem] font-medium transition-colors ${on ? "text-ink" : "text-ink-2"}`}
      >
        <t.icon size={22} weight={on ? "fill" : "regular"} className={on ? "text-link" : ""} aria-hidden="true" />
        {t.label}
      </Link>
    );
  };

  return (
    <nav
      aria-label="App"
      className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(10px,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="mx-auto flex h-[66px] max-w-[460px] items-center rounded-[16px] border border-line bg-[var(--header-bg)] px-1.5 shadow-lift backdrop-blur-xl">
        {TABS.slice(0, 2).map(tab)}
        <div className="flex flex-1 justify-center">
          <Link
            href="/signup"
            aria-label="Sell something: open your store"
            className="glass-cta -mt-7 grid size-[52px] place-items-center rounded-[14px] bg-primary text-on-primary"
          >
            <Plus size={24} weight="bold" aria-hidden="true" />
          </Link>
        </div>
        {TABS.slice(2).map(tab)}
      </div>
    </nav>
  );
}
