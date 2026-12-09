"use client";

import { Check, Clock, Gift, LinkSimple, LockKey, PaperPlaneRight, ShareNetwork, ShieldCheck, Timer, UserPlus } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { compact, LIVE, naira, priceBreakdown } from "@/lib/api";
import type { Creator, Product } from "@/lib/types";
import { BUYER_PROTECTION_HOURS, MARKETPLACE_FEE_RATE, PRODUCT_REFERRAL_RATE } from "@/lib/types";
import { Avatar } from "../product-ui";

const WEEK = 7 * 24 * 3600_000;

function useCountdown(iso?: string) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (!iso) return;
    let end = new Date(iso).getTime();
    while (end < Date.now()) end += WEEK; // sample data: keep the demo sale running
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [iso]);
  if (left === null) return null;
  const d = Math.floor(left / 86_400_000);
  const h = Math.floor((left % 86_400_000) / 3_600_000);
  const m = Math.floor((left % 3_600_000) / 60_000);
  const s = Math.floor((left % 60_000) / 1000);
  return `${d}d ${h}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
}

export function BuyBox({ product }: { product: Product }) {
  const { price, fee, total } = priceBreakdown(product.price);
  const countdown = useCountdown(product.saleEndsAt);
  const [code, setCode] = useState("");
  const [codeState, setCodeState] = useState<"idle" | "ok" | "bad">("idle");
  const [shared, setShared] = useState(false);

  const applyCode = (e: React.FormEvent) => {
    e.preventDefault();
    setCodeState(/^[A-Z0-9]{5,8}$/.test(code.trim().toUpperCase()) ? "ok" : "bad");
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: product.title, url });
      else {
        await navigator.clipboard.writeText(url);
        setShared(true);
        window.setTimeout(() => setShared(false), 2200);
      }
    } catch {
      /* user closed the share sheet */
    }
  };

  return (
    <div className="card rounded-[var(--radius-panel)] p-6 sm:p-7">
      <div className="flex items-end gap-3">
        <p className="font-display text-[2.6rem] font-extrabold leading-none tracking-[-0.03em] tabular text-ink">{naira(price)}</p>
        {product.compareAt ? <s className="pb-1 text-ink-2 tabular">{naira(product.compareAt)}</s> : null}
      </div>
      {product.compareAt ? (
        <p className="mt-4 flex items-center gap-2 rounded-xl bg-sale-soft px-3.5 py-2.5 text-sm text-sale">
          <Timer size={18} aria-hidden="true" />
          <span>
            Sale ends in <span className="tabular font-medium">{countdown ?? "a few days"}</span>
          </span>
        </p>
      ) : null}

      <dl className="mt-6 space-y-2.5 border-t border-line pt-5 text-[0.95rem]">
        <div className="flex justify-between text-ink-2"><dt>Product price</dt><dd className="tabular">{naira(price)}</dd></div>
        <div className="flex justify-between text-ink-2"><dt>Marketplace fee ({MARKETPLACE_FEE_RATE * 100}%)</dt><dd className="tabular">{naira(fee)}</dd></div>
        <div className="flex justify-between border-t border-line pt-3 font-semibold text-ink"><dt>Total today</dt><dd className="tabular">{naira(total)}</dd></div>
      </dl>

      <a href={LIVE.login} className="btn btn-primary mt-6 h-14 w-full text-base">Buy now for {naira(total)}</a>
      <p className="mt-3 text-center text-sm text-ink-2">One payment. Pay with Plugsy Wallet or Flutterwave.</p>

      <form onSubmit={applyCode} className="mt-6 rounded-2xl bg-raised p-4">
        <label htmlFor="ref-code" className="flex items-center gap-2 text-sm font-medium text-ink">
          <Gift size={18} className="text-link" aria-hidden="true" /> Who referred you? <span className="font-normal text-ink-2">Optional</span>
        </label>
        <div className="mt-3 flex gap-2">
          <input
            id="ref-code"
            value={code}
            onChange={(e) => (setCode(e.target.value.toUpperCase()), setCodeState("idle"))}
            placeholder="Purchase code"
            autoComplete="off"
            maxLength={8}
            aria-invalid={codeState === "bad"}
            aria-describedby="ref-code-msg"
            className="field h-12 min-h-0 flex-1 uppercase tracking-[0.08em] placeholder:normal-case placeholder:tracking-normal"
          />
          <button type="submit" className="btn btn-soft h-12 min-h-0 bg-surface" disabled={!code}>Apply</button>
        </div>
        <p id="ref-code-msg" className={`mt-2 min-h-5 text-sm ${codeState === "bad" ? "text-sale" : codeState === "ok" ? "text-money" : "text-ink-2"}`} aria-live="polite">
          {codeState === "ok" ? "Code saved. Your referrer is credited when you pay." : codeState === "bad" ? "Codes are 5 to 8 letters and numbers, like PLUGX9." : "Credits the person who sent you here."}
        </p>
      </form>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button type="button" onClick={share} className="btn btn-ghost btn-sm">
          {shared ? <Check size={18} aria-hidden="true" /> : <ShareNetwork size={18} aria-hidden="true" />}
          {shared ? "Link copied" : "Share"}
        </button>
        <a href={LIVE.login} className="btn btn-ghost btn-sm">
          <LinkSimple size={18} aria-hidden="true" /> Earn {PRODUCT_REFERRAL_RATE * 100}%
        </a>
      </div>

      <ul className="mt-6 space-y-4 border-t border-line pt-6">
        <li className="flex gap-3">
          <ShieldCheck size={22} className="shrink-0 text-link" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-ink">{BUYER_PROTECTION_HOURS}-hour buyer protection</p>
            <p className="text-sm text-ink-2">Report a genuine problem before the seller&apos;s funds are released.</p>
          </div>
        </li>
        <li className="flex gap-3">
          <LockKey size={22} className="shrink-0 text-link" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-ink">Safe delivery</p>
            <p className="text-sm text-ink-2">Delivered to your library only after a confirmed payment.</p>
          </div>
        </li>
      </ul>
    </div>
  );
}

export function CreatorCard({ creator }: { creator: Creator }) {
  const [following, setFollowing] = useState(false);
  return (
    <div className="card rounded-[var(--radius-panel)] p-6">
      <div className="flex items-center gap-4">
        <Avatar creator={creator} size={56} />
        <div className="min-w-0">
          <p className="truncate font-display text-lg font-bold text-ink">{creator.name}</p>
          <p className="text-sm text-ink-2">{creator.craft}, {creator.city}</p>
        </div>
      </div>
      <dl className="mt-5 grid grid-cols-3 divide-x divide-line rounded-2xl border border-line text-center">
        <div className="p-3"><dt className="text-xs text-ink-2">Sales</dt><dd className="font-display font-bold tabular text-ink">{creator.completedSales}</dd></div>
        <div className="p-3"><dt className="text-xs text-ink-2">Rating</dt><dd className="font-display font-bold tabular text-ink">{creator.rating}</dd></div>
        <div className="p-3"><dt className="text-xs text-ink-2">Followers</dt><dd className="font-display font-bold tabular text-ink">{compact(creator.followers + (following ? 1 : 0))}</dd></div>
      </dl>
      <div className="mt-5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-ink-2">Trust score</span>
          <span className="font-medium text-money">{creator.trust}% {creator.trust >= 85 ? "Strong" : "Good"}</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-raised" role="meter" aria-valuenow={creator.trust} aria-valuemin={0} aria-valuemax={100} aria-label="Trust score">
          <div className="h-full origin-left rounded-full bg-money" style={{ width: `${creator.trust}%` }} />
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2">
        <button type="button" onClick={() => setFollowing((v) => !v)} aria-pressed={following} className={`btn btn-sm ${following ? "btn-soft" : "btn-primary"}`}>
          {following ? <Check size={18} aria-hidden="true" /> : <UserPlus size={18} aria-hidden="true" />}
          {following ? "Following" : "Follow"}
        </button>
        <a href={LIVE.portfolio} className="btn btn-ghost btn-sm">View profile</a>
      </div>
    </div>
  );
}

export function AskSeller({ creator }: { creator: Creator }) {
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <section className="mt-12" aria-labelledby="ask-title">
      <h2 id="ask-title" className="text-2xl font-bold text-ink">Ask {creator.name.split(" ")[0]} a question</h2>
      <p className="mt-2 text-ink-2">Get an answer before you buy, or keep the conversation going after delivery.</p>
      {sent ? (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-line bg-surface p-5">
          <Clock size={22} className="shrink-0 text-link" aria-hidden="true" />
          <p className="text-ink">
            Sign in to send your message. <a href={LIVE.login} className="link">Sign in to Plugsy</a>
          </p>
        </div>
      ) : (
        <form
          className="mt-5 rounded-2xl border border-line bg-surface p-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (msg.trim()) setSent(true);
          }}
        >
          <label htmlFor="ask" className="sr-only">Your question</label>
          <textarea
            id="ask"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            rows={3}
            placeholder={`Is this right for a beginner?`}
            className="w-full resize-none rounded-xl bg-transparent p-3 text-ink outline-none placeholder:text-ink-2"
          />
          <div className="flex justify-end">
            <button type="submit" className="btn btn-primary btn-sm" disabled={!msg.trim()}>
              Send <PaperPlaneRight size={16} aria-hidden="true" />
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
