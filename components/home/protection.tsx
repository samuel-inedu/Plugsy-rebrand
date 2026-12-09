import { CaretDown, Clock, LockKey, SealCheck } from "@phosphor-icons/react/dist/ssr";
import { LIVE } from "@/lib/api";

const POINTS = [
  { icon: Clock, t: "10-hour buyer protection", s: "Report a genuine problem before the seller's funds are released." },
  { icon: LockKey, t: "Safe delivery", s: "Your product is delivered only after a confirmed payment." },
  { icon: SealCheck, t: "Verified creators", s: "Trust scores come from completed sales and buyer disputes. Ratings come only from verified buyers." },
];

const FAQ = [
  { q: "How do I buy a product?", a: "Find it in the marketplace and tap Buy now. Pay with your Plugsy Wallet or through Flutterwave, and the product is delivered to your library once payment is confirmed." },
  { q: "Where is my purchase?", a: "Everything you buy is saved to the library in your Plugsy account, so you can open it again any time from any device." },
  { q: "How does buyer protection work?", a: "After you pay, a 10-hour protection window starts. If something is genuinely wrong, report it within that window, before the seller's funds are released." },
  { q: "How do I contact support?", a: "Open Support from any page and chat with the Plugsy team. You can also message a seller directly from their product page." },
];

export function Protection() {
  return (
    <section className="section bg-surface" aria-labelledby="protect-title">
      <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
        <div>
          <h2 id="protect-title" className="text-[clamp(2.1rem,4.6vw,3.6rem)] font-extrabold text-ink">Buying on Plugsy is protected.</h2>
          <ul className="mt-10 divide-y divide-line overflow-hidden rounded-[var(--radius-card)] border border-line bg-bg">
            {POINTS.map(({ icon: Icon, t, s }) => (
              <li key={t} className="flex gap-4 p-5 sm:p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-raised text-link">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-sans text-base font-semibold tracking-normal text-ink">{t}</h3>
                  <p className="mt-1 text-[0.95rem] text-ink-2">{s}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-base font-medium tracking-normal text-ink-2">Questions people ask</h3>
          <div className="mt-4 divide-y divide-line border-y border-line">
            {FAQ.map((f, i) => (
              <details key={f.q} className="group" open={i === 0}>
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[1.2rem] font-bold tracking-[-0.015em] text-ink sm:text-[1.35rem] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <CaretDown size={20} className="shrink-0 text-ink-2 transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="max-w-xl pb-6 text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-ink-2">
            Still stuck? <a href={LIVE.support} className="link">Talk to support</a>
          </p>
        </div>
      </div>
    </section>
  );
}
