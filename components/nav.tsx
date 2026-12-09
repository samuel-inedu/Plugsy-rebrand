"use client";

import { CaretRight, House, Lifebuoy, Lightning, List, Storefront, UserSquare, X } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cleanPath } from "@/lib/path";
import { useEffect, useRef, useState } from "react";
import { LIVE } from "@/lib/api";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

const LINKS = [
  { href: "/marketplace", label: "Marketplace", icon: Storefront, note: "Courses, templates and tools" },
  { href: LIVE.portfolio, label: "Portfolio", icon: UserSquare, note: "Show the work that gets you hired" },
  { href: "/#how-it-works", label: "How it works", icon: Lightning, note: "Three steps to get going" },
  { href: LIVE.support, label: "Support", icon: Lifebuoy, note: "Chat with the Plugsy team" },
];

const AUTH_ROUTES = ["/signin", "/signup"];

export function Nav() {
  const pathname = cleanPath(usePathname());
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (AUTH_ROUTES.includes(pathname)) return null;

  const isActive = (href: string) => href.startsWith("/") && !href.includes("#") && pathname.startsWith(href);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary">
        Skip to content
      </a>
      <header className="fixed inset-x-0 top-0 z-50 hidden px-3 pt-3 sm:px-4 lg:block">
        <div
          className={`mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 rounded-full pl-4 pr-1.5 sm:h-16 sm:pl-5 sm:pr-2 transition-[background-color,box-shadow,border-color,backdrop-filter] duration-300 ${
            scrolled || open
              ? "border border-line bg-[var(--header-bg)] shadow-card backdrop-blur-xl"
              : "border border-transparent"
          }`}
        >
          <Link href="/" aria-label="Plugsy home" className="text-[0.9rem] text-ink sm:text-[1.05rem]">
            <Logo animate />
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className="rounded-full px-4 py-2.5 text-[0.95rem] text-ink-2 transition-colors hover:text-ink aria-[current=page]:text-ink aria-[current=page]:font-medium"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <ThemeToggle className="border border-line bg-surface/60 md:border-transparent md:bg-transparent" />
            <Link href="/signin" className="hidden rounded-full px-4 py-2.5 text-[0.95rem] text-ink-2 transition-colors hover:text-ink sm:inline-flex">
              Sign in
            </Link>
            <Link href="/signup" className="btn btn-primary btn-sm hidden sm:inline-flex">
              Get started
            </Link>
            <button
              ref={menuButton}
              type="button"
              className="grid size-11 place-items-center rounded-full border border-line bg-surface/60 text-ink md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} /> : <List size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu: full-screen sheet with big links and thumb-reachable actions */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col bg-bg px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-24 transition-[opacity,visibility] duration-300 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Mobile">
          <ul className="divide-y divide-line overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface">
            {[{ href: "/", label: "Home", icon: House, note: "Build. Sell. Get paid." }, ...LINKS].map((l, i) => (
              <li
                key={l.label}
                style={{ transitionDelay: open ? `${60 + i * 40}ms` : "0ms" }}
                className={`transition-[opacity,transform] duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
              >
                <Link href={l.href} className="flex items-center gap-3.5 px-4 py-3.5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-raised text-link">
                    <l.icon size={20} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-ink">{l.label}</span>
                    <span className="block truncate text-sm text-ink-2">{l.note}</span>
                  </span>
                  <CaretRight size={16} className="text-ink-2" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto grid grid-cols-2 gap-3">
          <Link href="/signin" className="btn btn-ghost">Sign in</Link>
          <Link href="/signup" className="btn btn-primary">Get started</Link>
        </div>
      </div>
    </>
  );
}
