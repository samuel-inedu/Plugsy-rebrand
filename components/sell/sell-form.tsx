"use client";

import {
  ArrowLeft,
  Camera,
  CaretRight,
  CheckCircle,
  FileArrowUp,
  LinkSimple,
  Plus,
  ShieldCheck,
  X,
} from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { naira, priceBreakdown } from "@/lib/api";
import { CATEGORIES } from "@/lib/types";

type Kind = "product" | "service";
type Photo = { url: string; name: string };

const EXTRA_SLOTS = 4;
const DRAFT_KEY = "plugsy-sell-draft";
const FORMATS = ["Video course", "Ebook / PDF", "Template", "Presets", "Audio", "Other"];
const DELIVERY = ["1 day", "3 days", "5 days", "7 days", "14 days"];
const REVISIONS = ["None", "1", "2", "3", "Unlimited"];

/** The Sell tab: photo-first listing editor. */
export function SellForm() {
  const [cover, setCover] = useState<Photo | null>(null);
  const [extras, setExtras] = useState<Photo[]>([]);
  const [kind, setKind] = useState<Kind>("product");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [onSale, setOnSale] = useState(false);
  const [compareAt, setCompareAt] = useState("");
  const [format, setFormat] = useState(FORMATS[0]);
  const [file, setFile] = useState("");
  const [link, setLink] = useState("");
  const [delivery, setDelivery] = useState(DELIVERY[2]);
  const [revisions, setRevisions] = useState(REVISIONS[2]);
  const [includes, setIncludes] = useState<string[]>([]);
  const [include, setInclude] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [toast, setToast] = useState("");
  const [done, setDone] = useState(false);

  const coverInput = useRef<HTMLInputElement>(null);
  const extraInput = useRef<HTMLInputElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  // Bring back a saved draft (text only; photos stay on the phone)
  useEffect(() => {
    try {
      const d = JSON.parse(window.localStorage.getItem(DRAFT_KEY) ?? "null");
      if (!d) return;
      setKind(d.kind ?? "product");
      setTitle(d.title ?? "");
      setCategory(d.category ?? "");
      setDescription(d.description ?? "");
      setPrice(d.price ?? "");
      setOnSale(!!d.onSale);
      setCompareAt(d.compareAt ?? "");
      setIncludes(d.includes ?? []);
    } catch {
      /* ignore a broken draft */
    }
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const asPhoto = (f: File): Photo => ({ url: URL.createObjectURL(f), name: f.name });

  function pickCover(files: FileList | null) {
    const f = files?.[0];
    if (!f) return;
    if (cover) URL.revokeObjectURL(cover.url);
    setCover(asPhoto(f));
  }

  function pickExtras(files: FileList | null) {
    if (!files) return;
    const room = EXTRA_SLOTS - extras.length;
    setExtras((x) => [...x, ...Array.from(files).slice(0, room).map(asPhoto)]);
  }

  function removeExtra(i: number) {
    setExtras((x) => {
      URL.revokeObjectURL(x[i].url);
      return x.filter((_, j) => j !== i);
    });
  }

  function addInclude() {
    const v = include.trim();
    if (!v || includes.length >= 8) return;
    setIncludes((x) => [...x, v]);
    setInclude("");
  }

  function saveDraft() {
    window.localStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({ kind, title, category, description, price, onSale, compareAt, includes }),
    );
    setToast("Draft saved on this phone");
  }

  function publish() {
    const e: string[] = [];
    if (!cover) e.push("Add a cover photo");
    if (title.trim().length < 4) e.push("Give it a name");
    if (!category) e.push("Pick a category");
    if (description.trim().length < 20) e.push("Write a short description (20+ characters)");
    if (!(Number(price) > 0)) e.push("Set a price");
    if (onSale && !(Number(compareAt) > Number(price))) e.push("Original price must be higher than the sale price");
    setErrors(e);
    if (e.length) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setDone(true);
  }

  const steps = [!!cover, title.trim().length >= 4 && !!category, description.trim().length >= 20, Number(price) > 0];
  const ready = steps.filter(Boolean).length;
  const amount = Number(price) || 0;
  const { total } = priceBreakdown(amount);

  const typeSwitch = (
    <div className="grid grid-cols-2 rounded-full bg-raised p-1 ring-1 ring-line" role="radiogroup" aria-label="Listing type">
      {(
        [
          ["product", "Digital product"],
          ["service", "Service"],
        ] as const
      ).map(([k, name]) => (
        <button
          key={k}
          type="button"
          role="radio"
          aria-checked={kind === k}
          onClick={() => setKind(k)}
          className={`h-9 rounded-full text-[0.7rem] font-semibold lg:h-10 lg:text-[0.8rem] transition-[background,color,box-shadow] duration-300 ${
            kind === k ? "bg-surface text-ink shadow-[0_2px_10px_-4px_rgba(6,13,43,0.3)]" : "text-ink-2"
          }`}
        >
          {name}
        </button>
      ))}
    </div>
  );

  return (
    <div className="mx-auto max-w-[560px] pb-36 pt-[max(14px,env(safe-area-inset-top))] lg:max-w-none lg:pb-16 lg:pt-8">
      <h1 className="sr-only">Sell on Plugsy</h1>

      {/* Top bar */}
      <header className="flex items-center justify-between px-[22px] lg:hidden">
        <Link href="/" aria-label="Back" className="grid size-10 place-items-center rounded-full bg-surface text-ink ring-1 ring-line">
          <ArrowLeft size={17} aria-hidden="true" />
        </Link>
        <p className="text-[0.76rem] font-semibold text-ink">New listing</p>
        <Ring value={ready} max={4} />
      </header>

      <div className="mx-[22px] mt-5 lg:hidden">{typeSwitch}</div>

      {/* Desktop header: title, type and actions in one row */}
      <header className="hidden items-center justify-between gap-6 lg:flex">
        <div>
          <p className="text-[1.6rem] font-semibold tracking-[-0.025em] text-ink">New listing</p>
          <p className="mt-1 text-[0.86rem] text-ink-2">Add photos, a name and a price. Buyers see it in the market once it&apos;s live.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-[300px]">{typeSwitch}</div>
          <Ring value={ready} max={4} />
          <button type="button" onClick={saveDraft} className="h-11 rounded-full bg-surface px-5 text-[0.84rem] font-medium text-ink ring-1 ring-line active:scale-[0.98]">
            Save draft
          </button>
          <button type="button" onClick={publish} className="h-11 rounded-full bg-deep px-7 text-[0.84rem] font-medium text-white shadow-[0_12px_24px_-12px_rgba(31,63,208,0.8)] active:scale-[0.98]">
            Publish
          </button>
        </div>
      </header>

      {errors.length ? (
        <div role="alert" className="rise mx-[22px] mt-4 rounded-[16px] lg:mx-0 lg:mt-6 lg:text-[0.8rem] bg-[#fdecec] px-4 py-3 text-[0.64rem] text-[#a31919] dark:bg-[#2a1214] dark:text-[#ff9b9b]">
          <p className="font-semibold">Almost there. Add these to publish:</p>
          <p className="mt-0.5">{errors.join(" · ")}</p>
        </div>
      ) : null}

      <div className="lg:mt-8 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start lg:gap-12">
      <div className="lg:sticky lg:top-24">
      {/* Photos: cover big on the left, four optional extras on the right */}
      <section aria-label="Photos" className="mt-5 px-[22px] lg:mt-0 lg:px-0">
        <input ref={coverInput} type="file" accept="image/*" className="sr-only" onChange={(e) => (pickCover(e.target.files), (e.target.value = ""))} />
        <input ref={extraInput} type="file" accept="image/*" multiple className="sr-only" onChange={(e) => (pickExtras(e.target.files), (e.target.value = ""))} />

        <div className="grid grid-cols-4 grid-rows-2 gap-2 lg:gap-3">
          <button
            type="button"
            onClick={() => coverInput.current?.click()}
            aria-label={cover ? "Change cover photo" : "Add cover photo"}
            className={`relative col-span-2 row-span-2 aspect-square overflow-hidden rounded-[20px] text-left transition-transform active:scale-[0.98] ${
              cover ? "bg-raised" : "feature isolate bg-surface ring-1 ring-inset ring-line dark:bg-[#0b0d12]"
            }`}
          >
            {cover ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={cover.url} alt="" className="absolute inset-0 size-full object-cover" />
                <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-[3px] text-[0.5rem] font-bold uppercase tracking-[0.1em] text-ink-fixed backdrop-blur">
                  Cover
                </span>
                <span className="absolute bottom-2 right-2 grid size-8 place-items-center rounded-full bg-white/90 text-ink-fixed backdrop-blur">
                  <Camera size={14} aria-hidden="true" />
                </span>
              </>
            ) : (
              <span className="relative z-10 flex h-full flex-col justify-between p-3.5 text-ink">
                <span className="grid size-9 place-items-center rounded-full bg-raised text-ink ring-1 ring-inset ring-line">
                  <Camera size={17} weight="fill" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[0.82rem] font-semibold leading-tight lg:text-[1.05rem]">Add cover</span>
                  <span className="mt-1 block text-[0.56rem] lg:text-[0.72rem] leading-snug text-ink-2 lg:text-[0.76rem]">The first thing buyers see</span>
                </span>
              </span>
            )}
          </button>

          {Array.from({ length: EXTRA_SLOTS }).map((_, i) => {
            const p = extras[i];
            return p ? (
              <div key={p.url} className="relative aspect-square overflow-hidden rounded-[14px] bg-raised">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.url} alt={`Photo ${i + 2}`} className="size-full object-cover" />
                <button
                  type="button"
                  aria-label={`Remove photo ${i + 2}`}
                  onClick={() => removeExtra(i)}
                  className="absolute right-1 top-1 grid size-5 place-items-center rounded-full bg-black/55 text-white backdrop-blur"
                >
                  <X size={10} weight="bold" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <button
                key={`slot-${i}`}
                type="button"
                aria-label="Add another photo"
                onClick={() => extraInput.current?.click()}
                disabled={i !== extras.length}
                className="grid aspect-square place-items-center rounded-[14px] bg-surface text-ink-2 ring-1 ring-line transition-opacity disabled:opacity-45"
              >
                <Plus size={15} aria-hidden="true" />
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-[0.58rem] text-ink-2 lg:mt-3 lg:text-[0.74rem]">Up to 4 more photos, optional · {extras.length}/4</p>
      </section>

      {/* Desktop: live preview of the market card */}
      <section aria-label="Preview" className="mt-8 hidden lg:block">
        <p className="app-title mb-2.5 px-1 text-[0.8rem] font-medium text-ink-2">How buyers see it</p>
        <div className="flex items-center gap-4 rounded-[20px] bg-surface p-3 ring-1 ring-line">
          <span className="relative aspect-[16/10] w-[180px] shrink-0 overflow-hidden rounded-[14px] bg-raised">
            {cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={cover.url} alt="" className="absolute inset-0 size-full object-cover" />
            ) : (
              <span className="absolute inset-0 grid place-items-center text-ink-2">
                <Camera size={22} aria-hidden="true" />
              </span>
            )}
          </span>
          <span className="min-w-0 flex-1">
            <span className="rounded-full bg-raised px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-ink-2">
              {category || (kind === "product" ? "Product" : "Service")}
            </span>
            <span className={`mt-2 block truncate text-[0.95rem] font-semibold ${title ? "text-ink" : "text-ink-2/60"}`}>
              {title || (kind === "product" ? "Your product name" : "Your service name")}
            </span>
            <span className="mt-1 block truncate text-[0.74rem] text-ink-2">{kind === "product" ? format : `${delivery} delivery`} · Ada Okonkwo</span>
            <span className="mt-2 flex items-baseline gap-2">
              <span className="text-[1rem] font-bold tabular text-ink">{naira(amount)}</span>
              {onSale && Number(compareAt) > amount ? <span className="text-[0.76rem] text-ink-2 line-through tabular">{naira(Number(compareAt))}</span> : null}
            </span>
          </span>
        </div>
      </section>
      </div>

      <div>
      {/* Name + description, written like a document */}
      <section aria-label="Name and description" className="mx-[22px] mt-6 border-b border-line pb-4 lg:mx-0 lg:mt-0 lg:rounded-[20px] lg:border-b-0 lg:bg-surface lg:px-6 lg:pb-4 lg:pt-5 lg:ring-1 lg:ring-line">
        <input
          value={title}
          maxLength={80}
          onChange={(e) => setTitle(e.target.value)}
          aria-label="Name"
          placeholder={kind === "product" ? "Name your product" : "Name your service"}
          className="app-title w-full bg-transparent text-[1.25rem] font-semibold lg:text-[1.7rem] tracking-[-0.02em] text-ink outline-none placeholder:text-ink-2/45 doc-input"
        />
        <textarea
          value={description}
          maxLength={1000}
          rows={4}
          onChange={(e) => setDescription(e.target.value)}
          aria-label="Description"
          placeholder="Describe it. Who is it for, and what will they get out of it?"
          className="mt-2 w-full resize-none bg-transparent text-[0.76rem] leading-relaxed lg:text-[0.92rem] text-ink outline-none placeholder:text-ink-2/60 doc-input"
        />
        <p className="text-right text-[0.54rem] tabular text-ink-2 lg:text-[0.7rem]">
          {title.length}/80 · {description.length}/1000
        </p>
      </section>

      {/* Settings rows */}
      <Group label="Details">
        <PickRow label="Category" value={category || "Choose"} muted={!category} options={CATEGORIES} onPick={setCategory} />
        {kind === "product" ? (
          <PickRow label="Format" value={format} options={FORMATS} onPick={setFormat} />
        ) : (
          <>
            <PickRow label="Delivery time" value={delivery} options={DELIVERY} onPick={setDelivery} />
            <PickRow label="Revisions" value={revisions} options={REVISIONS} onPick={setRevisions} />
          </>
        )}
      </Group>

      {/* Price */}
      <Group label="Price">
        <div className="px-4 pb-3 pt-4">
          <label className="flex items-baseline gap-1">
            <span className="font-display text-[1.4rem] font-extrabold text-ink-2 [font-stretch:115%]">₦</span>
            <input
              value={price ? Number(price).toLocaleString("en-NG") : ""}
              onChange={(e) => setPrice(e.target.value.replace(/\D/g, "").slice(0, 9))}
              inputMode="numeric"
              aria-label={onSale ? "Sale price" : "Price"}
              placeholder="0"
              className="w-full min-w-0 bg-transparent font-display text-[2rem] font-extrabold lg:text-[2.6rem] leading-none tracking-[-0.03em] text-ink outline-none tabular [font-stretch:115%] placeholder:text-ink-2/35"
            />
          </label>
          <p className="mt-2 text-[0.6rem] text-ink-2 lg:text-[0.8rem]">
            Buyer pays <span className="font-semibold text-ink">{naira(total)}</span> · you receive{" "}
            <span className="font-semibold text-deep">{naira(amount)}</span>
          </p>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
          <span>
            <span className="block text-[0.72rem] lg:text-[0.86rem] font-medium text-ink">On sale</span>
            <span className="block text-[0.56rem] lg:text-[0.72rem] text-ink-2">Show the old price crossed out</span>
          </span>
          <Toggle on={onSale} onChange={setOnSale} label="On sale" />
        </div>
        {onSale ? (
          <label className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
            <span className="text-[0.72rem] lg:text-[0.86rem] font-medium text-ink">Original price</span>
            <span className="flex items-center gap-0.5 text-[0.78rem] font-semibold text-ink-2">
              ₦
              <input
                value={compareAt ? Number(compareAt).toLocaleString("en-NG") : ""}
                onChange={(e) => setCompareAt(e.target.value.replace(/\D/g, "").slice(0, 9))}
                inputMode="numeric"
                placeholder="0"
                className="w-24 bg-transparent text-right text-ink line-through outline-none tabular placeholder:no-underline"
              />
            </span>
          </label>
        ) : null}
      </Group>

      {/* Delivery */}
      {kind === "product" ? (
        <Group label="What buyers get">
          <input ref={fileInput} type="file" className="sr-only" onChange={(e) => setFile(e.target.files?.[0]?.name ?? "")} />
          <button type="button" onClick={() => fileInput.current?.click()} className="flex w-full items-center gap-3 px-4 py-3 text-left">
            <Icon>
              <FileArrowUp size={16} aria-hidden="true" />
            </Icon>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[0.72rem] lg:text-[0.86rem] font-medium text-ink">{file || "Upload file"}</span>
              <span className="block text-[0.56rem] lg:text-[0.72rem] text-ink-2">{file ? "Tap to replace" : "Sent to their library after payment"}</span>
            </span>
            <CaretRight size={13} className="text-ink-2" aria-hidden="true" />
          </button>
          <label className="flex items-center gap-3 border-t border-line px-4 py-3">
            <Icon>
              <LinkSimple size={16} aria-hidden="true" />
            </Icon>
            <input
              value={link}
              onChange={(e) => setLink(e.target.value)}
              type="url"
              inputMode="url"
              aria-label="Or paste a link"
              placeholder="Or paste a link: Drive, Notion, Canva"
              className="min-w-0 flex-1 bg-transparent text-[0.72rem] lg:text-[0.86rem] text-ink outline-none placeholder:text-ink-2/70"
            />
          </label>
        </Group>
      ) : null}

      {/* Included */}
      <Group label="What's included" note="Short points buyers can scan">
        {includes.map((x, i) => (
          <div key={`${x}-${i}`} className="flex items-center gap-3 border-b border-line px-4 py-2.5 text-[0.72rem] lg:text-[0.86rem] text-ink">
            <span className="size-1.5 shrink-0 rounded-full bg-deep" />
            <span className="min-w-0 flex-1">{x}</span>
            <button type="button" aria-label={`Remove ${x}`} onClick={() => setIncludes((l) => l.filter((_, j) => j !== i))} className="text-ink-2">
              <X size={12} aria-hidden="true" />
            </button>
          </div>
        ))}
        <div className="flex items-center gap-2 py-1.5 pl-4 pr-1.5">
          <input
            value={include}
            onChange={(e) => setInclude(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addInclude())}
            aria-label="Add a point"
            placeholder={kind === "product" ? "e.g. 12 video lessons" : "e.g. 3 logo concepts"}
            className="h-9 min-w-0 flex-1 bg-transparent text-[0.72rem] lg:text-[0.86rem] text-ink outline-none placeholder:text-ink-2/70"
          />
          <button type="button" onClick={addInclude} disabled={!include.trim()} aria-label="Add point" className="grid size-8 place-items-center rounded-full bg-deep text-white transition-opacity disabled:opacity-30">
            <Plus size={14} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </Group>

      <p className="mx-[22px] mt-5 flex items-start gap-2 text-[0.58rem] leading-relaxed text-ink-2 lg:mx-0 lg:mt-6 lg:text-[0.78rem]">
        <ShieldCheck size={14} weight="fill" className="mt-px shrink-0 text-deep" aria-hidden="true" />
        Protected sale: the buyer&apos;s money is held until {kind === "product" ? "the file is delivered" : "you deliver the work"}, then paid into your
        Plugsy wallet. Buyers pay a 3% fee on top of your price.
      </p>
      </div>
      </div>

      {/* Actions */}
      <div className="tabbar fixed inset-x-0 bottom-0 z-50 px-[22px] pb-[max(12px,env(safe-area-inset-bottom))] pt-3 lg:hidden">
        <div className="mx-auto flex max-w-[516px] gap-2.5">
          <button type="button" onClick={saveDraft} className="h-12 rounded-full bg-surface px-5 text-[0.74rem] font-semibold text-ink ring-1 ring-line active:scale-[0.98]">
            Save draft
          </button>
          <button type="button" onClick={publish} className="h-12 flex-1 rounded-full bg-deep text-[0.76rem] font-semibold text-white active:scale-[0.98]">
            Publish
          </button>
        </div>
      </div>

      {toast ? (
        <p role="status" className="fixed inset-x-0 bottom-24 z-50 mx-auto w-fit rounded-full bg-ink px-4 py-2 text-[0.64rem] font-medium text-bg shadow-lg">
          {toast}
        </p>
      ) : null}

      {done ? (
        <div className="fixed inset-0 z-[60] grid place-items-end bg-black/40 backdrop-blur-sm sm:place-items-center" role="dialog" aria-modal="true" aria-labelledby="done-title">
          <div className="rise w-full rounded-t-[28px] bg-surface px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-6 text-center sm:max-w-sm sm:rounded-[28px]">
            <CheckCircle size={46} weight="fill" className="mx-auto text-deep" aria-hidden="true" />
            <p id="done-title" className="mt-3 text-[0.96rem] font-semibold text-ink">Your listing is ready</p>
            <p className="mx-auto mt-1 max-w-[280px] text-[0.64rem] text-ink-2">
              This is a preview of the new Plugsy, so nothing was published yet. Selling goes live once accounts are connected.
            </p>
            <div className="mt-5 grid gap-2">
              <Link href="/marketplace" className="grid h-11 place-items-center rounded-full bg-deep text-[0.74rem] font-semibold text-white">
                Go to market
              </Link>
              <button type="button" onClick={() => setDone(false)} className="h-11 rounded-full text-[0.74rem] font-semibold text-ink">
                Keep editing
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** Small progress ring: how much of the listing is filled in. */
function Ring({ value, max }: { value: number; max: number }) {
  const r = 16;
  const c = 2 * Math.PI * r;
  return (
    <span className="relative grid size-10 place-items-center" role="img" aria-label={`${value} of ${max} ready`}>
      <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90">
        <circle cx="20" cy="20" r={r} fill="none" strokeWidth="3" className="stroke-line-strong/60" />
        <circle
          cx="20"
          cy="20"
          r={r}
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - value / max)}
          className="stroke-deep transition-[stroke-dashoffset] duration-500"
        />
      </svg>
      <span className="text-[0.56rem] lg:text-[0.72rem] font-bold tabular text-ink">
        {value}/{max}
      </span>
    </span>
  );
}

function Group({ label, note, children }: { label: string; note?: string; children: React.ReactNode }) {
  return (
    <section aria-label={label} className="mx-[22px] mt-6 lg:mx-0">
      <div className="mb-2 flex items-baseline justify-between px-1">
        <h2 className="app-title text-[0.7rem] font-semibold text-ink-2 lg:text-[0.82rem]">{label}</h2>
        {note ? <span className="text-[0.54rem] text-ink-2 lg:text-[0.72rem] lg:text-[0.86rem]">{note}</span> : null}
      </div>
      <div className="overflow-hidden rounded-[18px] bg-surface ring-1 ring-line lg:rounded-[20px]">{children}</div>
    </section>
  );
}

/** A settings row that opens the phone's own picker. */
function PickRow({ label, value, muted, options, onPick }: { label: string; value: string; muted?: boolean; options: readonly string[]; onPick: (v: string) => void }) {
  return (
    <label className="relative flex items-center justify-between gap-3 border-b border-line px-4 py-3.5 last:border-b-0 lg:px-5 lg:py-4">
      <span className="text-[0.72rem] lg:text-[0.86rem] font-medium text-ink">{label}</span>
      <span className={`flex items-center gap-1 text-[0.7rem] lg:text-[0.84rem] ${muted ? "text-deep" : "text-ink-2"}`}>
        {value}
        <CaretRight size={12} aria-hidden="true" />
      </span>
      <select value={muted ? "" : value} onChange={(e) => onPick(e.target.value)} aria-label={label} className="absolute inset-0 cursor-pointer opacity-0">
        {muted ? <option value="" disabled /> : null}
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

function Icon({ children }: { children: React.ReactNode }) {
  return <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-raised text-deep">{children}</span>;
}

function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={`relative h-6 w-10 shrink-0 rounded-full transition-colors ${on ? "bg-deep" : "bg-line-strong"}`}
    >
      <span className={`absolute left-0 top-0.5 size-5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-[18px]" : "translate-x-0.5"}`} />
    </button>
  );
}
