"use client";

import { ArrowUpRight, PaperPlaneRight, X } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getProduct, naira } from "@/lib/api";
import { photoSrc } from "@/lib/photos";
import { Avatar, Verified } from "./avatar";
import { firstName, type Update } from "./chat-data";

/** Full-screen updates: bars fill and auto-advance, tap left/right, hold to pause. */
export function UpdateViewer({
  list,
  start,
  onSeen,
  onClose,
  onReply,
  canReply,
}: {
  list: Update[];
  start: number;
  onSeen: (id: string) => void;
  onClose: () => void;
  onReply: (u: Update, slide: number, text: string) => void;
  canReply: (u: Update) => boolean;
}) {
  const [who, setWho] = useState(start);
  const [slide, setSlide] = useState(0);
  const [held, setHeld] = useState(false);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");
  const downAt = useRef(0);
  // A long press only pauses; it should not also skip
  const tap = (go: () => void) => () => {
    if (Date.now() - downAt.current < 300) go();
  };

  const u = list[who];
  const s = u.slides[slide];
  const product = s.product ? getProduct(s.product) : undefined;

  useEffect(() => {
    if (u.who.id !== "me") onSeen(u.id);
  }, [u, onSeen]);

  function next() {
    if (slide < u.slides.length - 1) return setSlide(slide + 1);
    if (who < list.length - 1) {
      setWho(who + 1);
      setSlide(0);
      return;
    }
    onClose();
  }

  function prev() {
    if (slide > 0) return setSlide(slide - 1);
    if (who > 0) {
      setWho(who - 1);
      setSlide(list[who - 1].slides.length - 1);
    }
  }

  function send(e: React.FormEvent) {
    e.preventDefault();
    const v = text.trim();
    if (v) onReply(u, slide, v);
  }

  const paused = held || typing;

  return (
    <div className="fixed inset-0 z-[70] bg-black" role="dialog" aria-modal="true" aria-label={`${u.who.name}'s update`}>
      <div className="relative mx-auto flex h-full max-w-[480px] flex-col">
        {/* Picture */}
        <div className="absolute inset-0 overflow-hidden sm:rounded-[24px]">
          {s.photo ? (
            <Image key={`${u.id}-${slide}`} src={photoSrc(s.photo)} alt="" fill sizes="480px" className="object-cover" priority />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={s.src} alt="" className="absolute inset-0 size-full object-cover" />
          )}
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/65 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
        </div>

        {/* Tap zones: left goes back, right goes on; hold anywhere to pause */}
        <div
          className="absolute inset-0 z-10 flex"
          onPointerDown={() => ((downAt.current = Date.now()), setHeld(true))}
          onPointerUp={() => setHeld(false)}
          onPointerLeave={() => setHeld(false)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <button type="button" aria-label="Previous" className="h-full w-1/3" onClick={tap(prev)} />
          <button type="button" aria-label="Next" className="h-full flex-1" onClick={tap(next)} />
        </div>

        {/* Bars + who */}
        <div className="relative z-20 px-3 pt-[max(10px,env(safe-area-inset-top))]">
          <div className="flex gap-1">
            {u.slides.map((_, i) => (
              <span key={i} className="h-[2.5px] flex-1 overflow-hidden rounded-full bg-white/30">
                {i < slide ? <span className="block h-full w-full bg-white" /> : null}
                {i === slide ? (
                  <span
                    key={`${u.id}-${slide}`}
                    className="story-fill block h-full w-full bg-white"
                    style={{ animationPlayState: paused ? "paused" : "running" }}
                    onAnimationEnd={next}
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2.5 px-1">
            <Avatar who={u.who} size={34} />
            <p className="flex min-w-0 items-center gap-1 text-[0.74rem] font-semibold text-white">
              <span className="truncate">{u.who.id === "me" ? "Your update" : u.who.name}</span>
              {u.who.verified ? <Verified size={14} /> : null}
              <span className="font-normal text-white/60">{s.time}</span>
            </p>
            <button type="button" onClick={onClose} aria-label="Close" className="ml-auto grid size-9 place-items-center rounded-full text-white">
              <X size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Caption, product and reply */}
        <div className="relative z-20 mt-auto px-4 pb-[max(14px,env(safe-area-inset-bottom))]">
          {s.text ? <p className="max-w-[320px] text-[1.02rem] font-semibold leading-snug text-white [text-wrap:balance]">{s.text}</p> : null}
          {product ? (
            <Link
              href={`/marketplace/${product.slug}`}
              className="mt-3 inline-flex h-9 items-center gap-2 rounded-full bg-white pl-1.5 pr-3.5 text-[0.66rem] font-semibold text-ink-fixed"
            >
              <span className="relative size-6 overflow-hidden rounded-full bg-black/10">
                <Image src={photoSrc(product.cover.photo)} alt="" fill sizes="48px" className="object-cover" />
              </span>
              View product · {naira(product.price)}
              <ArrowUpRight size={12} aria-hidden="true" />
            </Link>
          ) : null}
          {canReply(u) ? (
            <form onSubmit={send} className="mt-4 flex items-center gap-2">
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                onFocus={() => setTyping(true)}
                onBlur={() => setTyping(false)}
                aria-label={`Reply to ${firstName(u.who)}`}
                placeholder={`Reply to ${firstName(u.who)}…`}
                className="h-11 min-w-0 flex-1 rounded-full bg-white/10 px-4 text-[0.74rem] text-white outline-none doc-input ring-1 ring-inset ring-white/25 backdrop-blur placeholder:text-white/60"
              />
              <button
                type="submit"
                disabled={!text.trim()}
                aria-label="Send reply"
                className="grid size-11 place-items-center rounded-full bg-deep text-white transition-opacity disabled:opacity-40"
              >
                <PaperPlaneRight size={16} weight="fill" aria-hidden="true" />
              </button>
            </form>
          ) : null}
        </div>
      </div>
    </div>
  );
}
