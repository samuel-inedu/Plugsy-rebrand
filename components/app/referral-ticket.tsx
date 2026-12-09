"use client";

import { Check, Copy } from "@phosphor-icons/react";
import { useState } from "react";

const CODE = "PLUGX9";
// Fixed bar widths, so the barcode renders the same on server and client
const BARS = [3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1];

function Barcode({ className = "" }: { className?: string }) {
  let y = 0;
  return (
    <svg viewBox="0 0 16 64" preserveAspectRatio="none" className={className} aria-hidden="true">
      {BARS.map((h, i) => {
        const rect = i % 2 === 0 ? <rect key={i} x="0" y={y} width="16" height={h} fill="currentColor" /> : null;
        y += h + 0.75;
        return rect;
      })}
    </svg>
  );
}

/** The referral code as a pass: perforated stub, punched notches, fields like a real ticket. */
export function ReferralTicket() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(CODE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the code is still on screen */
    }
  }

  return (
    <section id="referral" aria-label="Your referral pass" className="px-[22px]">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <h2 className="app-title text-[0.98rem] font-semibold tracking-[-0.015em] text-ink">Refer &amp; earn</h2>
          <p className="mt-0.5 text-[0.66rem] text-ink-2">Invite creators. Earn on every sale they make.</p>
        </div>
        <button
          type="button"
          onClick={copy}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-surface px-3 text-[0.68rem] font-semibold text-ink ring-1 ring-line transition-transform active:scale-95"
        >
          {copied ? <Check size={13} weight="bold" aria-hidden="true" /> : <Copy size={13} weight="bold" aria-hidden="true" />}
          {copied ? "Copied" : "Copy code"}
        </button>
      </div>

      <div className="ticket-shadow">
      <div className="ticket relative flex h-[148px] text-white">
        {/* Main part */}
        <div className="ticket-main relative flex min-w-0 flex-1 flex-col justify-between overflow-hidden rounded-l-[18px] py-4 pl-5 pr-4">
          <div className="flex items-center justify-between">
            <p className="text-[0.54rem] font-semibold uppercase tracking-[0.2em] text-white/60">Plugsy · Referral pass</p>
            <p className="text-[0.54rem] font-semibold uppercase tracking-[0.2em] text-white/60">Nº 0419</p>
          </div>
          <p className="font-display text-[1.7rem] leading-none tracking-[0.08em]">{CODE}</p>
          <dl className="grid grid-cols-3 gap-2 border-t border-dashed border-white/20 pt-2.5">
            {[
              ["Reward", "Up to 30%"],
              ["Valid on", "Every sale"],
              ["Expires", "Never"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[0.5rem] font-semibold uppercase tracking-[0.16em] text-white/50">{k}</dt>
                <dd className="mt-0.5 text-[0.7rem] font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Perforation */}
        <div className="ticket-perf relative w-0" aria-hidden="true" />

        {/* Stub */}
        <div className="ticket-stub relative flex w-[78px] shrink-0 flex-col items-center justify-between rounded-r-[18px] py-4">
          <p className="text-[0.5rem] font-bold uppercase tracking-[0.2em] [writing-mode:vertical-rl]">Admit one</p>
          <Barcode className="h-[52px] w-4" />
        </div>
      </div>
      </div>
    </section>
  );
}
