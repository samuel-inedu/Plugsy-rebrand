"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Briefcase,
  Camera,
  CircleHalf,
  FileText,
  Info,
  Lifebuoy,
  LockSimple,
  Receipt,
  ShieldCheck,
  SignOut,
  Storefront,
  Translate,
  UserCircle,
  Wallet,
  X,
  type Icon,
} from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { LIVE } from "@/lib/api";
import { photoSrc } from "@/lib/photos";

// Demo account until sign-in is wired up
type Me = { name: string; handle: string; bio: string; photo?: string };
const DEFAULT_ME: Me = { name: "Ada Okonkwo", handle: "adacreates", bio: "Designer and content creator in Lagos." };
const ME_KEY = "plugsy-profile";
const NOTIFY_KEY = "plugsy-notifications";
const LANG_KEY = "plugsy-language";
const LANGUAGES = ["English", "Pidgin", "Yorùbá", "Igbo", "Hausa"];
const THEMES = [
  ["system", "System"],
  ["light", "Light"],
  ["dark", "Dark"],
] as const;

/** The Profile tab: account card, then grouped settings rows. */
export function ProfileApp() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [me, setMe] = useState<Me>(DEFAULT_ME);
  const [notify, setNotify] = useState(true);
  const [lang, setLang] = useState("English");
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = JSON.parse(window.localStorage.getItem(ME_KEY) ?? "null");
      if (saved) setMe({ ...DEFAULT_ME, ...saved, photo: undefined });
    } catch {
      /* ignore */
    }
    setNotify(window.localStorage.getItem(NOTIFY_KEY) !== "0");
    setLang(window.localStorage.getItem(LANG_KEY) ?? "English");
  }, []);

  function save(next: Me) {
    setMe(next);
    const { photo: _photo, ...text } = next;
    window.localStorage.setItem(ME_KEY, JSON.stringify(text));
  }

  const themeLabel = THEMES.find(([k]) => k === theme)?.[1] ?? "System";

  return (
    <div className="mx-auto max-w-[560px] pb-28 pt-[max(14px,env(safe-area-inset-top))] lg:grid lg:max-w-none lg:grid-cols-[340px_minmax(0,1fr)] lg:items-start lg:gap-x-10 lg:pb-16 lg:pt-8">
      <h1 className="py-2.5 text-center text-[0.86rem] font-medium text-ink app-title lg:col-span-2 lg:mb-6 lg:py-0 lg:text-left lg:text-[1.6rem] lg:tracking-[-0.025em]">Profile</h1>

      {/* Account card */}
      <section aria-label="Your account" className="rise mx-[18px] mt-3 rounded-[20px] bg-surface ring-1 ring-line lg:col-start-1 lg:row-start-2 lg:mx-0 lg:mt-0 lg:rounded-[24px]">
        <button type="button" onClick={() => setEditing(true)} className="flex w-full items-center gap-4 p-4 text-left lg:flex-col lg:px-6 lg:pb-6 lg:pt-8 lg:text-center">
          <span className="relative size-[62px] shrink-0 lg:size-[112px] overflow-hidden rounded-full bg-raised">
            {me.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={me.photo} alt="" className="size-full object-cover" />
            ) : (
              <Image src={photoSrc("goldenPortrait")} alt="" fill sizes="124px" className="object-cover" />
            )}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[0.92rem] font-medium text-ink lg:text-[1.3rem] lg:tracking-[-0.02em]">{me.name}</span>
            <span className="mt-0.5 block truncate text-[0.66rem] text-ink-2 lg:mt-1 lg:text-[0.86rem]">@{me.handle}</span>
            {me.bio ? <span className="mt-1 line-clamp-1 block text-[0.64rem] text-ink-2 lg:mt-3 lg:line-clamp-3 lg:text-[0.84rem] lg:leading-relaxed">{me.bio}</span> : null}
            <span className="mt-5 hidden h-10 items-center justify-center rounded-full bg-raised px-5 text-[0.82rem] text-ink ring-1 ring-line lg:inline-flex">Edit profile</span>
          </span>
        </button>
        <dl className="grid grid-cols-3 border-t border-line">
          {[
            ["Purchases", "12"],
            ["Listings", "3"],
            ["Followers", "248"],
          ].map(([k, v], i) => (
            <div key={k} className={`px-2 py-3 text-center lg:py-4 ${i ? "border-l border-line" : ""}`}>
              <dd className="text-[0.84rem] font-medium text-ink tabular lg:text-[1.1rem]">{v}</dd>
              <dt className="mt-0.5 text-[0.56rem] text-ink-2 lg:text-[0.74rem]">{k}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Desktop: settings sit in two columns beside the profile card */}
      <div className="lg:col-start-2 lg:row-span-3 lg:row-start-2 lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-6 lg:gap-y-8">
      <Group label="Account" d={1}>
        <Row icon={UserCircle} label="Manage profile" onClick={() => setEditing(true)} />
        <Row icon={Wallet} label="Wallet & payouts" href="/marketplace" />
        <Row icon={LockSimple} label="Password & security" href={LIVE.login} external />
        <Row icon={Bell} label="Notifications" end={<Toggle on={notify} onChange={(v) => (setNotify(v), window.localStorage.setItem(NOTIFY_KEY, v ? "1" : "0"))} label="Notifications" />} />
        <PickRow
          icon={Translate}
          label="Language"
          value={lang}
          options={LANGUAGES.map((l) => [l, l] as const)}
          onPick={(v) => (setLang(v), window.localStorage.setItem(LANG_KEY, v))}
        />
      </Group>

      <Group label="Selling" d={2}>
        <Row icon={Storefront} label="Sell something" href="/sell" />
        <Row icon={Receipt} label="Orders" value="2 new" href="/chat" />
        <Row icon={Briefcase} label="Portfolio" href={LIVE.portfolio} external />
      </Group>

      <Group label="Preferences" d={3}>
        <PickRow icon={CircleHalf} label="Theme" value={mounted ? themeLabel : "System"} options={THEMES} current={theme} onPick={setTheme} />
        <Row icon={Info} label="About Plugsy" href={LIVE.about} external />
      </Group>

      <Group label="Support" d={4}>
        <Row icon={Lifebuoy} label="Help centre" value="Chat with us" href="/chat" />
        <Row icon={FileText} label="Terms of use" href={LIVE.terms} external />
        <Row icon={ShieldCheck} label="Privacy policy" href={LIVE.privacy} external />
      </Group>
      </div>

      <Link
        href="/signin"
        className="mx-[18px] mt-6 flex h-12 items-center justify-center gap-2 rounded-[16px] bg-surface text-[0.76rem] text-[#d33] lg:col-start-1 lg:row-start-3 lg:mx-0 lg:mt-4 lg:text-[0.86rem] ring-1 ring-line dark:text-[#ff6b6b]"
      >
        <SignOut size={17} aria-hidden="true" />
        Log out
      </Link>
      <p className="mt-4 text-center text-[0.56rem] text-ink-2 lg:col-start-1 lg:row-start-4 lg:self-start lg:text-[0.72rem]">Plugsy · Preview build</p>

      {editing ? <EditSheet me={me} onSave={(m) => (save(m), setEditing(false))} onClose={() => setEditing(false)} /> : null}
    </div>
  );
}

function Group({ label, d, children }: { label: string; d: number; children: React.ReactNode }) {
  return (
    <section aria-label={label} className="rise mx-[18px] mt-6 lg:mx-0 lg:mt-0" style={{ "--d": d } as React.CSSProperties}>
      <h2 className="app-title mb-2 px-1 text-[0.68rem] font-normal text-ink-2 lg:mb-2.5 lg:text-[0.82rem]">{label}</h2>
      <ul className="overflow-hidden rounded-[18px] bg-surface ring-1 ring-line">{children}</ul>
    </section>
  );
}

const rowClass = "flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors active:bg-raised lg:gap-3.5 lg:px-5 lg:py-4 lg:hover:bg-raised";

function RowInner({ icon: I, label, value, end, external }: { icon: Icon; label: string; value?: string; end?: React.ReactNode; external?: boolean }) {
  return (
    <>
      <I size={19} className="shrink-0 text-ink" aria-hidden="true" />
      <span className="min-w-0 flex-1 truncate text-[0.76rem] text-ink lg:text-[0.88rem]">{label}</span>
      {value ? <span className="text-[0.66rem] text-ink-2 lg:text-[0.8rem]">{value}</span> : null}
      {end ?? (external ? <ArrowUpRight size={13} className="shrink-0 text-ink-2" aria-hidden="true" /> : <ArrowRight size={13} className="shrink-0 text-ink-2" aria-hidden="true" />)}
    </>
  );
}

function Row(props: { icon: Icon; label: string; value?: string; href?: string; external?: boolean; onClick?: () => void; end?: React.ReactNode }) {
  const { href, onClick, end } = props;
  return (
    <li className="border-b border-line last:border-b-0">
      {href ? (
        props.external ? (
          <a href={href} className={rowClass}>
            <RowInner {...props} />
          </a>
        ) : (
          <Link href={href} className={rowClass}>
            <RowInner {...props} />
          </Link>
        )
      ) : onClick ? (
        <button type="button" onClick={onClick} className={rowClass}>
          <RowInner {...props} />
        </button>
      ) : (
        <div className={rowClass}>
          <RowInner {...props} end={end} />
        </div>
      )}
    </li>
  );
}

/** A row that opens the phone's own picker. */
function PickRow({
  icon,
  label,
  value,
  options,
  current,
  onPick,
}: {
  icon: Icon;
  label: string;
  value: string;
  options: readonly (readonly [string, string])[];
  current?: string;
  onPick: (v: string) => void;
}) {
  return (
    <li className="relative border-b border-line last:border-b-0">
      <div className={rowClass}>
        <RowInner icon={icon} label={label} value={value} />
      </div>
      <select
        value={current ?? value}
        onChange={(e) => onPick(e.target.value)}
        aria-label={label}
        className="absolute inset-0 cursor-pointer opacity-0"
      >
        {options.map(([k, name]) => (
          <option key={k} value={k}>
            {name}
          </option>
        ))}
      </select>
    </li>
  );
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

function EditSheet({ me, onSave, onClose }: { me: Me; onSave: (m: Me) => void; onClose: () => void }) {
  const [draft, setDraft] = useState(me);
  const photo = useRef<HTMLInputElement>(null);
  const valid = draft.name.trim().length >= 2 && /^[a-z0-9_.]{3,20}$/.test(draft.handle);

  return (
    <div className="fixed inset-0 z-[60] grid place-items-end bg-black/40 backdrop-blur-sm sm:place-items-center" role="dialog" aria-modal="true" aria-labelledby="edit-title">
      <div className="rise max-h-[92dvh] w-full overflow-y-auto rounded-t-[28px] bg-bg px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-4 sm:max-w-md sm:rounded-[28px]">
        <div className="flex items-center justify-between">
          <button type="button" onClick={onClose} aria-label="Close" className="grid size-9 place-items-center rounded-full text-ink">
            <X size={18} aria-hidden="true" />
          </button>
          <p id="edit-title" className="text-[0.8rem] font-medium text-ink">Edit profile</p>
          <button
            type="button"
            disabled={!valid}
            onClick={() => onSave({ ...draft, name: draft.name.trim(), bio: draft.bio.trim() })}
            className="h-8 rounded-full bg-deep px-4 text-[0.68rem] font-medium text-white disabled:opacity-40"
          >
            Save
          </button>
        </div>

        <input
          ref={photo}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) setDraft((d) => ({ ...d, photo: URL.createObjectURL(f) }));
            e.target.value = "";
          }}
        />
        <button type="button" onClick={() => photo.current?.click()} aria-label="Change photo" className="relative mx-auto mt-5 block size-[84px] overflow-hidden rounded-full bg-raised">
          {draft.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={draft.photo} alt="" className="size-full object-cover" />
          ) : (
            <Image src={photoSrc("goldenPortrait")} alt="" fill sizes="168px" className="object-cover" />
          )}
          <span className="absolute inset-0 grid place-items-center bg-black/35 text-white">
            <Camera size={20} aria-hidden="true" />
          </span>
        </button>

        <div className="mt-6 overflow-hidden rounded-[18px] bg-surface ring-1 ring-line">
          <Field label="Name">
            <input value={draft.name} maxLength={40} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className="doc-input w-full bg-transparent text-right text-[0.76rem] text-ink outline-none" />
          </Field>
          <Field label="Username">
            <span className="flex items-center justify-end text-[0.76rem] text-ink-2">
              @
              <input
                value={draft.handle}
                maxLength={20}
                onChange={(e) => setDraft({ ...draft, handle: e.target.value.toLowerCase().replace(/[^a-z0-9_.]/g, "") })}
                style={{ width: `${Math.max(draft.handle.length, 3) + 0.5}ch` }}
                className="doc-input bg-transparent text-right text-ink outline-none"
              />
            </span>
          </Field>
          <label className="block px-4 py-3.5">
            <span className="text-[0.76rem] text-ink">Bio</span>
            <textarea
              value={draft.bio}
              maxLength={120}
              rows={3}
              onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
              placeholder="Tell buyers what you do"
              className="doc-input mt-1.5 w-full resize-none bg-transparent text-[0.72rem] leading-relaxed text-ink outline-none placeholder:text-ink-2"
            />
            <span className="block text-right text-[0.54rem] text-ink-2 tabular">{draft.bio.length}/120</span>
          </label>
        </div>
        <p className="mt-3 px-1 text-[0.58rem] text-ink-2">Saved on this phone for now. Your Plugsy account will sync it once sign-in is live.</p>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex items-center gap-4 border-b border-line px-4 py-3.5">
      <span className="shrink-0 text-[0.76rem] text-ink">{label}</span>
      <span className="min-w-0 flex-1">{children}</span>
    </label>
  );
}
