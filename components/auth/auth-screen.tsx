"use client";

import { AppleLogo, ArrowLeft, ArrowRight, CheckCircle, EnvelopeSimple, Eye, EyeSlash, WarningCircle } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { LIVE } from "@/lib/api";
import { type PhotoKey, photoSrc } from "@/lib/photos";
import { Logo } from "../logo";
import { LogoMark } from "../logo-mark";
import { ThemeToggle } from "../theme-toggle";

type Mode = "signin" | "signup";

const SLIDES = [
  { title: "Sell what you make.", body: "Courses, templates and tools, with protected checkout." },
  { title: "Show the work that gets you hired.", body: "One portfolio link for every client." },
  { title: "Get paid straight to your wallet.", body: "Sales and referral earnings in naira." },
];

// Creators at work: a different one each hour
const AUTH_PHOTOS: { key: PhotoKey; pos: string }[] = [
  { key: "authDesk", pos: "50% 30%" },
  { key: "authLaptop", pos: "50% 25%" },
  { key: "authFilming", pos: "60% 35%" },
  { key: "authPhone", pos: "50% 30%" },
  { key: "authCelebrate", pos: "50% 25%" },
];
const HOUR = 3_600_000;

/** Photo for the current hour. Picked after load so every visitor gets the right one, then fades in. */
function AuthPhoto({ sizes }: { sizes: string }) {
  const [i, setI] = useState<number | null>(null);
  useEffect(() => {
    const pick = () => setI(Math.floor(Date.now() / HOUR) % AUTH_PHOTOS.length);
    pick();
    // Switch on the hour if the page stays open
    let t = window.setTimeout(function tick() {
      pick();
      t = window.setTimeout(tick, HOUR);
    }, HOUR - (Date.now() % HOUR));
    return () => window.clearTimeout(t);
  }, []);
  if (i === null) return null;
  const p = AUTH_PHOTOS[i];
  return (
    <Image
      key={p.key}
      src={photoSrc(p.key)}
      alt=""
      fill
      priority
      sizes={sizes}
      className="-z-10 object-cover opacity-0 [&.is-in]:animate-[auth-photo_0.8s_ease_both]"
      onLoad={(e) => e.currentTarget.classList.add("is-in")}
      style={{ objectPosition: p.pos }}
    />
  );
}

/** Dark at the bottom, clear at the top, so the words always read. */
const AUTH_FADE = "absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(5,7,16,.95)_0%,rgba(5,7,16,.78)_22%,rgba(5,7,16,.35)_48%,rgba(5,7,16,0)_72%)]";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3a7.2 7.2 0 0 1-10.8-3.8h-4v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.2 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.2 6.6l4 3.1A7.2 7.2 0 0 1 12 4.8Z" />
    </svg>
  );
}

/** The photo half: logo, way back to the site, and three short lines with dots. */
function PhotoPanel({ slide, setSlide, className = "", compact = false }: { slide: number; setSlide: (n: number) => void; className?: string; compact?: boolean }) {
  return (
    <div className={`relative isolate overflow-hidden bg-[#0b0c10] text-white ${className}`}>
      <AuthPhoto sizes="(min-width: 1024px) 560px, 100vw" />
      <div className={AUTH_FADE} />
      <div className="absolute inset-x-0 top-0 -z-10 h-28 bg-[linear-gradient(180deg,rgba(5,7,16,.35),transparent)]" />
      <div className={`flex h-full flex-col ${compact ? "p-4" : "p-7"}`}>
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="Plugsy home" className={`text-white ${compact ? "text-[0.8rem]" : "text-[0.95rem]"}`}>
            <Logo />
          </Link>
          <Link href="/" className={`inline-flex items-center gap-1.5 rounded-full bg-white/12 text-white backdrop-blur-md transition-colors hover:bg-white/20 ${compact ? "min-h-9 px-3.5 text-[0.78rem]" : "min-h-10 px-4 text-sm"}`}>
            Back to website <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <div className={`mt-auto text-center ${compact ? "hidden" : ""}`}>
          <p className="font-display text-[1.9rem] font-bold leading-tight tracking-[-0.02em]" aria-live="polite">
            {SLIDES[slide].title}
          </p>
          <p className="mt-2 text-white/75">{SLIDES[slide].body}</p>
          <div className="mt-6 flex justify-center gap-2" role="group" aria-label="Choose a message">
            {SLIDES.map((s, i) => (
              <button
                key={s.title}
                type="button"
                onClick={() => setSlide(i)}
                aria-label={`Show message ${i + 1}`}
                aria-pressed={slide === i}
                className="grid h-6 place-items-center"
              >
                <span className={`block h-1 rounded-full transition-[width,background-color] duration-300 ${slide === i ? "w-7 bg-white" : "w-4 bg-white/40"}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AuthForm({ mode, embedded = false }: { mode: Mode; embedded?: boolean }) {
  const id = useId();
  const signup = mode === "signup";
  const [show, setShow] = useState(false);
  const [values, setValues] = useState({ first: "", last: "", email: "", password: "", agree: false, remember: true });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const set = (k: keyof typeof values, v: string | boolean) => {
    setValues((s) => ({ ...s, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (signup && !values.first.trim()) next.first = "Enter your first name";
    if (signup && !values.last.trim()) next.last = "Enter your last name";
    if (!EMAIL.test(values.email.trim())) next.email = "Enter a valid email, like ada@example.com";
    if (values.password.length < 8) next.password = "Use at least 8 characters";
    if (signup && !values.agree) next.agree = "Please accept the terms to continue";
    setErrors(next);
    if (Object.keys(next).length === 0) setDone(true);
    else document.getElementById(`${id}-${Object.keys(next)[0]}`)?.focus();
  };

  if (done)
    return (
      <div className="text-center" role="status">
        <CheckCircle size={48} weight="fill" className="mx-auto text-money" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-bold text-ink">{signup ? "Details look good" : "Ready to sign in"}</h2>
        <p className="mx-auto mt-2 max-w-xs text-ink-2">This new design is a preview. Finish on the current Plugsy site for now.</p>
        <a href={signup ? LIVE.register : LIVE.login} className="btn btn-primary mt-6 w-full">
          Continue on plugsy.ng
        </a>
        <button type="button" onClick={() => setDone(false)} className="mt-3 min-h-11 text-sm text-ink-2 hover:text-ink">
          Go back
        </button>
      </div>
    );

  const field = (k: "first" | "last" | "email" | "password", label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label htmlFor={`${id}-${k}`} className="mb-1 block text-[0.8rem] font-medium text-ink lg:mb-1.5 lg:text-sm">
        {label}
      </label>
      <div className="relative">
        <input
          id={`${id}-${k}`}
          value={values[k]}
          onChange={(e) => set(k, e.target.value)}
          aria-invalid={!!errors[k]}
          aria-describedby={errors[k] ? `${id}-${k}-err` : undefined}
          className={`field h-11 min-h-0 lg:h-12 ${k === "password" ? "pr-12" : ""} ${errors[k] ? "!border-sale" : ""}`}
          {...props}
        />
        {k === "password" ? (
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute right-0.5 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-lg text-ink-2 hover:text-ink"
          >
            {show ? <EyeSlash size={18} /> : <Eye size={18} />}
          </button>
        ) : null}
      </div>
      {errors[k] ? (
        <p id={`${id}-${k}-err`} className="mt-1 flex items-center gap-1.5 text-[0.8rem] text-sale lg:mt-1.5 lg:text-sm">
          <WarningCircle size={16} aria-hidden="true" /> {errors[k]}
        </p>
      ) : null}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate>
      {embedded ? null : (
        <>
      <h1 className="font-display text-[1.55rem] font-bold tracking-[-0.03em] text-ink lg:text-[clamp(1.9rem,4vw,2.4rem)]">
        {signup ? "Create an account" : "Welcome back"}
      </h1>
      <p className="mt-1.5 text-sm text-ink-2 lg:mt-2 lg:text-[0.95rem]">
        {signup ? "Already have an account? " : "New to Plugsy? "}
        <Link href={signup ? "/signin" : "/signup"} className="link">
          {signup ? "Sign in" : "Create an account"}
        </Link>
      </p>

      <div className="mt-5 grid grid-cols-2 gap-2.5 lg:mt-7 lg:gap-3">
        <a href={signup ? LIVE.register : LIVE.login} className="btn btn-ghost h-11 min-h-0 text-[0.9rem] lg:h-12 lg:text-[0.97rem]">
          <GoogleMark /> Google
        </a>
        <a href={signup ? LIVE.register : LIVE.login} className="btn btn-ghost h-11 min-h-0 text-[0.9rem] lg:h-12 lg:text-[0.97rem]">
          <AppleLogo size={18} weight="fill" aria-hidden="true" /> Apple
        </a>
      </div>

      <div className="my-5 flex items-center gap-4 text-xs text-ink-2 lg:my-6">
        <span className="h-px flex-1 bg-line" />
        or with email
        <span className="h-px flex-1 bg-line" />
      </div>

        </>
      )}

      <div className="space-y-3 lg:space-y-4">
        {signup ? (
          <div className="grid grid-cols-2 gap-2.5 lg:gap-3">
            {field("first", "First name", { autoComplete: "given-name", placeholder: "Ada" })}
            {field("last", "Last name", { autoComplete: "family-name", placeholder: "Obi" })}
          </div>
        ) : null}
        {field("email", "Email", { type: "email", autoComplete: "email", inputMode: "email", placeholder: "you@example.com" })}
        {field("password", "Password", {
          type: show ? "text" : "password",
          autoComplete: signup ? "new-password" : "current-password",
          placeholder: signup ? "At least 8 characters" : "Your password",
        })}
      </div>

      {signup ? (
        <div className="mt-3.5 lg:mt-4">
          <label className="flex cursor-pointer items-start gap-2.5 text-[0.82rem] text-ink-2 lg:gap-3 lg:text-sm">
            <input
              id={`${id}-agree`}
              type="checkbox"
              checked={values.agree}
              onChange={(e) => set("agree", e.target.checked)}
              className="mt-0.5 size-[18px] shrink-0 accent-[var(--primary)]"
            />
            <span>
              I agree to the{" "}
              <a href={LIVE.terms} className="link">Terms</a> and{" "}
              <a href={LIVE.privacy} className="link">Privacy policy</a>
            </span>
          </label>
          {errors.agree ? <p className="mt-1 text-[0.8rem] text-sale lg:text-sm">{errors.agree}</p> : null}
        </div>
      ) : (
        <div className="mt-3.5 flex items-center justify-between lg:mt-4">
          <label className="flex cursor-pointer items-center gap-2 text-[0.82rem] text-ink-2 lg:gap-2.5 lg:text-sm">
            <input type="checkbox" checked={values.remember} onChange={(e) => set("remember", e.target.checked)} className="size-[18px] accent-[var(--primary)]" />
            Remember me
          </label>
          <a href={LIVE.login} className="link text-[0.82rem] lg:text-sm">Forgot password?</a>
        </div>
      )}

      <button type="submit" className="btn btn-primary mt-5 h-12 w-full text-[0.97rem] lg:mt-7 lg:h-[52px] lg:text-base">
        {signup ? "Create account" : "Sign in"}
      </button>
    </form>
  );
}

/** Phones and tablets: photo on top, a white sheet with three clear ways in. Email opens as a second step. */
function MobileAuth({ mode }: { mode: Mode }) {
  const signup = mode === "signup";
  const [step, setStep] = useState<"choose" | "email">("choose");
  const pill = "flex h-12 w-full items-center justify-center gap-2.5 rounded-full text-[0.9rem] font-medium transition-colors";

  return (
    <div className="flex min-h-svh flex-col bg-[#0b0c10] lg:hidden">
      <div className={`relative isolate flex flex-col overflow-hidden text-white ${step === "choose" ? "min-h-[320px] flex-1" : "h-[190px] shrink-0"}`}>
        <AuthPhoto sizes="100vw" />
        <div className={AUTH_FADE} />
        <div className="absolute inset-x-0 top-0 -z-10 h-24 bg-[linear-gradient(180deg,rgba(5,7,16,.35),transparent)]" />
        <div className="flex flex-1 flex-col px-5 pb-9 pt-[max(16px,env(safe-area-inset-top))]">
          <div className="flex items-center justify-between">
            <Link href="/" aria-label="Plugsy home" className="grid size-9 place-items-center">
              <LogoMark className="h-[22px] text-white" />
            </Link>
            <Link href="/" className="inline-flex h-8 items-center gap-1 rounded-full bg-black/35 px-3 text-[0.74rem] text-white backdrop-blur-md">
              Back to site <ArrowRight size={12} aria-hidden="true" />
            </Link>
          </div>
          {step === "choose" ? (
            <div className="mt-auto text-center">
              <h1 className="font-display text-[1.25rem] font-bold leading-snug">{signup ? "Start selling in minutes." : "Welcome back."}</h1>
              <p className="mx-auto mt-1.5 max-w-[270px] text-[0.8rem] leading-relaxed text-white/75">
                The place to sell what you make, show your work and get paid.
              </p>
            </div>
          ) : null}
        </div>
      </div>

      <div className={`relative -mt-5 rounded-t-[22px] bg-surface ${step === "email" ? "flex-1" : "flex-none"} px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-6`}>
        <div className="mx-auto w-full max-w-[400px]">
          {step === "choose" ? (
            <>
              <div className="space-y-2.5">
                <button type="button" onClick={() => setStep("email")} className={`${pill} bg-ink text-bg`}>
                  <EnvelopeSimple size={18} aria-hidden="true" /> Continue with email
                </button>
                <a href={signup ? LIVE.register : LIVE.login} className={`${pill} border border-line-strong text-ink hover:bg-raised`}>
                  <GoogleMark /> Continue with Google
                </a>
                <a href={signup ? LIVE.register : LIVE.login} className={`${pill} border border-line-strong text-ink hover:bg-raised`}>
                  <AppleLogo size={18} weight="fill" aria-hidden="true" /> Continue with Apple
                </a>
              </div>
              <p className="mt-5 text-center text-[0.8rem] text-ink-2">
                {signup ? "Already have an account? " : "Don't have an account? "}
                <Link href={signup ? "/signin" : "/signup"} className="font-medium text-link">
                  {signup ? "Sign in" : "Sign up"}
                </Link>
              </p>
              <p className="mt-3 text-center text-[0.68rem] leading-relaxed text-ink-2">
                By continuing you agree to the <a href={LIVE.terms} className="underline">Terms</a> and{" "}
                <a href={LIVE.privacy} className="underline">Privacy policy</a>.
              </p>
            </>
          ) : (
            <>
              <div className="mb-5 flex items-center gap-3">
                <button type="button" onClick={() => setStep("choose")} aria-label="Back to sign-in options" className="grid size-9 place-items-center rounded-full bg-raised text-ink">
                  <ArrowLeft size={16} aria-hidden="true" />
                </button>
                <h1 className="font-display text-[1.05rem] font-bold text-ink">{signup ? "Create your account" : "Sign in with email"}</h1>
              </div>
              <AuthForm mode={mode} embedded />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function AuthScreen({ mode }: { mode: Mode }) {
  const [slide, setSlide] = useState(0);

  return (
    <div className="relative min-h-svh">
      <MobileAuth mode={mode} />

      {/* Desktop: one floating card, photo on the left and the form on the right */}
      <div className="hidden min-h-svh items-center justify-center p-6 lg:flex">
        <div className="absolute right-6 top-6">
          <ThemeToggle className="border border-line" />
        </div>
        <div className="grid h-[min(760px,calc(100svh-48px))] w-full max-w-[1120px] grid-cols-[1fr_1fr] gap-3 rounded-[32px] border border-line bg-surface p-3 shadow-lift">
          <PhotoPanel slide={slide} setSlide={setSlide} className="rounded-[24px]" />
          <div className="beams flex items-center justify-center overflow-y-auto rounded-[24px] px-10 py-10 xl:px-16">
            <div className="w-full max-w-[420px]">
              <AuthForm mode={mode} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
