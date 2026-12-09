"use client";

import { Bell, ChatCircleDots, House, PlusCircle, Storefront, User, type Icon } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cleanPath } from "@/lib/path";
import { photoSrc } from "@/lib/photos";
import { Logo } from "../logo";
import { ThemeToggle } from "../theme-toggle";
import { Intro } from "./intro";

// Sign-in screens stand on their own
const STANDALONE = ["/signin", "/signup"];

const NAV: { href: string; label: string; icon: Icon; match: (p: string) => boolean }[] = [
  { href: "/", label: "Home", icon: House, match: (p) => p === "/" },
  { href: "/marketplace", label: "Market", icon: Storefront, match: (p) => p.startsWith("/marketplace") },
  { href: "/sell", label: "Sell", icon: PlusCircle, match: (p) => p === "/sell" },
  { href: "/chat", label: "Chat", icon: ChatCircleDots, match: (p) => p === "/chat" },
  { href: "/profile", label: "Profile", icon: User, match: (p) => p === "/profile" },
];

/** Phones: bottom tab bar (rendered in the layout). Desktop: the same tabs across the top. */
export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = cleanPath(usePathname());
  if (STANDALONE.includes(pathname)) return <main id="main">{children}</main>;

  return (
    <>
      {pathname === "/" ? <Intro /> : null}
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-deep focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <TopBar pathname={pathname} />
      <main id="main" className="min-w-0 lg:mx-auto lg:max-w-[1200px] lg:px-6">
        {children}
      </main>
    </>
  );
}

function TopBar({ pathname }: { pathname: string }) {
  return (
    <header className="sticky top-0 z-40 hidden border-b border-line bg-bg/80 backdrop-blur-xl lg:block">
      <div className="mx-auto grid h-16 max-w-[1200px] grid-cols-[1fr_auto_1fr] items-center px-6">
        <Link href="/" aria-label="Plugsy home" className="w-fit text-[1.05rem] text-ink">
          <Logo />
        </Link>

        <nav aria-label="App">
          <ul className="flex items-center gap-1 rounded-full bg-surface p-1 ring-1 ring-line">
            {NAV.map((n) => {
              const on = n.match(pathname);
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={on ? "page" : undefined}
                    className={`flex h-10 items-center gap-2 rounded-full px-4 text-[0.84rem] transition-colors ${
                      on ? "bg-deep text-white shadow-[0_8px_20px_-10px_rgba(31,63,208,0.8)]" : "text-ink-2 hover:bg-raised hover:text-ink"
                    }`}
                  >
                    <n.icon size={17} weight={on ? "fill" : "regular"} aria-hidden="true" />
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center justify-end gap-2">
          <ThemeToggle className="bg-surface !text-ink ring-1 ring-line" />
          <Link href="/signin" aria-label="Notifications" className="relative grid size-10 place-items-center rounded-full bg-surface text-ink ring-1 ring-line">
            <Bell size={18} aria-hidden="true" />
            <span className="absolute right-[10px] top-[10px] size-[7px] rounded-full bg-pop ring-2 ring-surface" />
          </Link>
          <Link href="/profile" aria-label="Your profile" className="relative size-10 overflow-hidden rounded-full bg-raised ring-1 ring-line">
            <Image src={photoSrc("goldenPortrait")} alt="" fill sizes="80px" className="object-cover" />
          </Link>
        </div>
      </div>
    </header>
  );
}
