import Link from "next/link";
import { LIVE } from "@/lib/api";
import { Logo } from "./logo";

const COLUMNS = [
  { title: "Product", links: [{ href: "/marketplace", label: "Marketplace" }, { href: LIVE.portfolio, label: "Portfolio" }, { href: "/#referrals", label: "Referrals" }] },
  { title: "Company", links: [{ href: LIVE.about, label: "About Plugsy" }, { href: LIVE.instagram, label: "Instagram" }] },
  { title: "Help", links: [{ href: LIVE.support, label: "Support" }, { href: LIVE.policy, label: "Marketplace policy" }, { href: LIVE.terms, label: "Terms of service" }, { href: LIVE.privacy, label: "Privacy policy" }] },
];

export function Footer() {
  return (
    <footer className="band-lit bg-band text-band-ink">
      <div className="wrap pb-10 pt-20 sm:pt-28">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,2fr)]">
          <div>
            <Link href="/" aria-label="Plugsy home" className="text-[1.35rem]">
              <Logo />
            </Link>
            <p className="mt-6 max-w-xs text-band-ink-2">Smart, low cost and for all. Sell what you make, show your work and keep every payment in one place.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/signup" className="btn btn-primary btn-sm">Create free account</a>
              <a href="/signin" className="btn btn-sm border border-band-line text-band-ink hover:border-band-ink">Sign in</a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="font-sans text-sm font-medium tracking-normal text-band-ink-2">{col.title}</h2>
                <ul className="mt-4 space-y-1">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="inline-flex min-h-11 items-center text-band-ink transition-colors hover:text-band-accent">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-20 flex flex-col gap-3 border-t border-band-line pt-8 text-sm text-band-ink-2 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Plugsy. Built in Nigeria for smarter, more affordable access.</p>
          <p>Secure payments with Plugsy Wallet and Flutterwave. Stand-in photos from Unsplash.</p>
        </div>
      </div>
    </footer>
  );
}
