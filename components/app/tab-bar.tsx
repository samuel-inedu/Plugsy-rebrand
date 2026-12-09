"use client";

import { ChatCircleDots, House, Storefront, User } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LIVE } from "@/lib/api";
import { cleanPath } from "@/lib/path";

const TABS = [
  { href: "/", label: "Home", icon: House, match: (p: string) => p === "/" },
  { href: "/marketplace", label: "Market", icon: Storefront, match: (p: string) => p === "/marketplace" },
  // Chat is also where people reach customer support
  { href: LIVE.support, label: "Chat", icon: ChatCircleDots, match: () => false },
  { href: "/signin", label: "Profile", icon: User, match: () => false },
];

/** Phones and tablets: a quiet bottom bar. Outline icons; the current tab fills in deep blue. */
export function TabBar() {
  const pathname = cleanPath(usePathname());
  if (pathname.startsWith("/marketplace/")) return null;

  return (
    <nav aria-label="App" className="tabbar fixed inset-x-0 bottom-0 z-50 pb-[max(8px,env(safe-area-inset-bottom))] lg:hidden">
      <ul className="mx-auto flex max-w-[520px] px-3 pt-2">
        {TABS.map((t) => {
          const on = t.match(pathname);
          return (
            <li key={t.label} className="flex-1">
              <Link
                href={t.href}
                aria-current={on ? "page" : undefined}
                className={`flex flex-col items-center gap-1 py-1 transition-[color,transform] active:scale-90 ${on ? "text-deep" : "text-ink-2"}`}
              >
                <t.icon size={22} weight={on ? "fill" : "regular"} aria-hidden="true" />
                <span className={`text-[0.6rem] ${on ? "font-semibold" : "font-medium"}`}>{t.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
