"use client";

import { ArrowLeft, ArrowUpRight, Image as ImageIcon, Microphone, MicrophoneSlash, PaperPlaneRight, Phone, PhoneDisconnect, SpeakerHigh } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getProduct, LIVE, naira } from "@/lib/api";
import { photoSrc } from "@/lib/photos";
import { Avatar, Verified } from "./avatar";
import { firstName, type Msg, type Thread } from "./chat-data";

/** One conversation, laid out like X messages: profile on top, bubbles, composer. */
export function ChatThread({
  thread,
  typing,
  onBack,
  onSend,
  onAccept,
  onDelete,
}: {
  thread: Thread;
  typing: boolean;
  onBack: () => void;
  onSend: (m: Omit<Msg, "id" | "from" | "time">) => void;
  onAccept: () => void;
  onDelete: () => void;
}) {
  const [text, setText] = useState("");
  const [calling, setCalling] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLInputElement>(null);
  const who = thread.who;

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [thread.messages.length, typing]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const v = text.trim();
    if (!v) return;
    onSend({ text: v });
    setText("");
  }

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-bg lg:relative lg:inset-auto lg:z-auto lg:h-full lg:min-h-0" role="dialog" aria-modal="true" aria-label={`Chat with ${who.name}`}>
      {/* Top bar */}
      <header className="tabbar border-b border-line">
        <div className="mx-auto flex max-w-[600px] items-center gap-3 px-4 pb-2.5 pt-[max(10px,env(safe-area-inset-top))] lg:h-[72px] lg:max-w-none lg:px-6 lg:py-0">
          <button type="button" onClick={onBack} aria-label="Back" className="grid size-9 place-items-center rounded-full text-ink active:bg-raised lg:hidden">
            <ArrowLeft size={19} aria-hidden="true" />
          </button>
          <Avatar who={who} size={32} />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="flex items-center gap-1 text-[0.76rem] font-semibold text-ink lg:text-[0.92rem]">
              <span className="truncate">{who.name}</span>
              {who.verified ? <Verified size={14} /> : null}
            </p>
            <p className="truncate text-[0.58rem] text-ink-2 lg:text-[0.74rem]">{who.logo ? "Usually replies in 10 minutes" : `@${who.handle}`}</p>
          </div>
          {thread.request ? null : (
            <button
              type="button"
              onClick={() => setCalling(true)}
              aria-label={`Call ${who.name}`}
              className="grid size-10 place-items-center rounded-full bg-surface text-ink ring-1 ring-line transition-transform active:scale-90"
            >
              <Phone size={18} aria-hidden="true" />
            </button>
          )}
        </div>
      </header>

      {calling ? <CallScreen thread={thread} onEnd={() => setCalling(false)} /> : null}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-[600px] px-4 pb-4 lg:max-w-[780px] lg:px-8">
          {/* Profile summary */}
          <div className="border-b border-line px-4 pb-6 pt-7 text-center">
            <div className="mx-auto w-fit">
              <Avatar who={who} size={68} />
            </div>
            <p className="mt-3 flex items-center justify-center gap-1 text-[0.9rem] font-semibold text-ink lg:text-[1.1rem]">
              {who.name}
              {who.verified ? <Verified size={16} /> : null}
            </p>
            <p className="text-[0.64rem] text-ink-2 lg:text-[0.8rem]">@{who.handle}</p>
            <p className="mx-auto mt-2 max-w-[280px] text-[0.64rem] leading-relaxed text-ink-2 lg:max-w-[380px] lg:text-[0.8rem]">{who.bio}</p>
            {who.logo ? (
              <a href={LIVE.support} className="mt-3 inline-flex h-8 items-center gap-1 rounded-full bg-surface px-3.5 text-[0.62rem] font-semibold text-ink ring-1 ring-line">
                Live chat on plugsy.ng <ArrowUpRight size={11} aria-hidden="true" />
              </a>
            ) : null}
          </div>

          <ol className="mt-4 space-y-1.5">
            {thread.messages.map((m, i) => {
              const prev = thread.messages[i - 1];
              const next = thread.messages[i + 1];
              const firstOfGroup = !prev || prev.from !== m.from;
              const lastOfGroup = !next || next.from !== m.from || next.time !== m.time;
              return (
                <li key={m.id} className={`flex flex-col ${m.from === "me" ? "items-end" : "items-start"} ${firstOfGroup && i ? "pt-2.5" : ""}`}>
                  <Bubble m={m} lastOfGroup={lastOfGroup} />
                  {lastOfGroup ? <span className="mt-1 px-1 text-[0.54rem] text-ink-2 lg:text-[0.68rem]">{m.time}</span> : null}
                </li>
              );
            })}
            {typing ? (
              <li className="flex pt-2.5" aria-label={`${firstName(who)} is typing`}>
                <span className="flex gap-1 rounded-[20px] rounded-bl-md bg-raised px-4 py-3.5">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="size-1.5 animate-bounce rounded-full bg-ink-2" style={{ animationDelay: `${d * 120}ms` }} />
                  ))}
                </span>
              </li>
            ) : null}
          </ol>
          <div ref={end} />
        </div>
      </div>

      {/* Composer, or accept/delete for a request */}
      <div className="tabbar border-t border-line">
        <div className="mx-auto max-w-[600px] px-4 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5 lg:max-w-[780px] lg:px-8 lg:py-4">
          {thread.request ? (
            <div className="pb-1 text-center">
              <p className="text-[0.66rem] text-ink-2">
                {firstName(who)} wants to message you. Accept to reply, or delete the request.
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <button type="button" onClick={onDelete} className="h-11 rounded-full bg-surface text-[0.72rem] font-semibold text-[#d33] ring-1 ring-line">
                  Delete
                </button>
                <button type="button" onClick={onAccept} className="h-11 rounded-full bg-deep text-[0.72rem] font-semibold text-white">
                  Accept
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="flex items-center gap-2 rounded-full bg-raised py-1 pl-1.5 pr-1">
              <input
                ref={photo}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) onSend({ image: URL.createObjectURL(f) });
                  e.target.value = "";
                }}
              />
              <button type="button" onClick={() => photo.current?.click()} aria-label="Send a photo" className="grid size-9 place-items-center rounded-full text-deep">
                <ImageIcon size={19} aria-hidden="true" />
              </button>
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                aria-label="Message"
                placeholder="Start a message"
                className="h-9 min-w-0 flex-1 bg-transparent text-[0.76rem] text-ink lg:text-[0.88rem] outline-none placeholder:text-ink-2 doc-input"
              />
              <button
                type="submit"
                disabled={!text.trim()}
                aria-label="Send"
                className="grid size-9 place-items-center rounded-full bg-deep text-white transition-opacity disabled:opacity-30"
              >
                <PaperPlaneRight size={15} weight="fill" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function Bubble({ m, lastOfGroup }: { m: Msg; lastOfGroup: boolean }) {
  const mine = m.from === "me";
  const tail = lastOfGroup ? (mine ? "rounded-br-md" : "rounded-bl-md") : "";

  if (m.product) {
    const p = getProduct(m.product);
    if (!p) return null;
    return (
      <Link href={`/marketplace/${p.slug}`} className={`block w-[230px] overflow-hidden rounded-[20px] bg-surface ring-1 ring-line ${tail}`}>
        <span className="relative block aspect-[16/10] bg-raised">
          <Image src={photoSrc(p.cover.photo)} alt="" fill sizes="460px" className="object-cover" />
        </span>
        <span className="block px-3.5 py-3">
          <span className="line-clamp-2 text-[0.7rem] font-semibold leading-snug text-ink">{p.title}</span>
          <span className="mt-1 flex items-center justify-between text-[0.64rem]">
            <span className="font-semibold text-ink tabular">{naira(p.price)}</span>
            <span className="inline-flex items-center gap-0.5 font-semibold text-deep">
              View <ArrowUpRight size={11} aria-hidden="true" />
            </span>
          </span>
        </span>
      </Link>
    );
  }

  if (m.image) {
    return (
      <span className={`block w-[220px] overflow-hidden rounded-[20px] bg-raised ${tail}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={m.image} alt="Photo you sent" className="max-h-[320px] w-full object-cover" />
      </span>
    );
  }

  return (
    <span className={`flex max-w-[78%] flex-col lg:max-w-[62%] ${mine ? "items-end" : "items-start"}`}>
      {m.replyTo ? (
        <span className={`mb-1 max-w-full border-deep px-2.5 text-[0.6rem] leading-snug text-ink-2 ${mine ? "border-r-2 text-right" : "border-l-2"}`}>
          Replied to their update
          <span className="line-clamp-1 text-ink">{m.replyTo}</span>
        </span>
      ) : null}
      <span
        className={`whitespace-pre-wrap break-words rounded-[20px] px-3.5 py-2.5 text-[0.76rem] leading-snug lg:px-4 lg:text-[0.88rem] ${tail} ${
          mine ? "bg-deep text-white" : "bg-raised text-ink"
        }`}
      >
        {m.text}
      </span>
    </span>
  );
}

/** Voice call screen. A preview for now: it rings but doesn't connect. */
function CallScreen({ thread, onEnd }: { thread: Thread; onEnd: () => void }) {
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(false);
  const who = thread.who;
  return (
    <div className="fixed inset-0 z-[80] lg:grid lg:place-items-center lg:bg-black/50 lg:backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={`Calling ${who.name}`}>
      <div className="relative flex h-full flex-col items-center overflow-hidden bg-[#0b0d12] text-white lg:h-[680px] lg:w-[400px] lg:rounded-[32px] lg:ring-1 lg:ring-white/10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_0%,rgba(53,87,255,0.45),transparent_65%)]" />
      <div className="relative mt-[max(96px,calc(env(safe-area-inset-top)+72px))] flex flex-col items-center">
        <span className="relative grid place-items-center">
          <span className="absolute size-[132px] animate-ping rounded-full bg-white/10 [animation-duration:2s]" />
          <span className="rounded-full ring-4 ring-white/10">
            <Avatar who={who} size={112} />
          </span>
        </span>
        <p className="mt-6 flex items-center gap-1.5 text-[1.15rem] font-semibold">
          {who.name}
          {who.verified ? <Verified size={18} /> : null}
        </p>
        <p className="mt-1 text-[0.72rem] text-white/60" aria-live="polite">Calling…</p>
      </div>

      <p className="relative mx-auto mt-auto max-w-[260px] text-center text-[0.58rem] leading-relaxed text-white/45">
        Preview: calls connect once Plugsy accounts are live.
      </p>
      <div className="relative mb-[max(36px,calc(env(safe-area-inset-bottom)+24px))] mt-6 flex items-center gap-7">
        <CallButton label={muted ? "Unmute" : "Mute"} on={muted} onClick={() => setMuted(!muted)}>
          {muted ? <MicrophoneSlash size={22} aria-hidden="true" /> : <Microphone size={22} aria-hidden="true" />}
        </CallButton>
        <button type="button" onClick={onEnd} aria-label="End call" className="grid size-[68px] place-items-center rounded-full bg-[#e5383b] text-white transition-transform active:scale-90">
          <PhoneDisconnect size={28} weight="fill" aria-hidden="true" />
        </button>
        <CallButton label="Speaker" on={speaker} onClick={() => setSpeaker(!speaker)}>
          <SpeakerHigh size={22} aria-hidden="true" />
        </CallButton>
      </div>
      </div>
    </div>
  );
}

function CallButton({ label, on, onClick, children }: { label: string; on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={on}
      className={`grid size-14 place-items-center rounded-full backdrop-blur transition-[background,color,transform] active:scale-90 ${on ? "bg-white text-ink-fixed" : "bg-white/12 text-white"}`}
    >
      {children}
    </button>
  );
}
