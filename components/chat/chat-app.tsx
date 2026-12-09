"use client";

import { Headset, MagnifyingGlass, Plus, PushPin, X } from "@phosphor-icons/react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LogoMark } from "../logo-mark";
import { ThemeToggle } from "../theme-toggle";
import { Avatar, Verified } from "./avatar";
import { firstName, ME, type Msg, type Person, THREADS, type Thread, type Update, UPDATES } from "./chat-data";
import { ChatThread } from "./chat-thread";
import { UpdateViewer } from "./update-viewer";

type Tab = "all" | "unread" | "requests";
const SEEN_KEY = "plugsy-seen-updates";
let nextId = 0;
const uid = () => `m${Date.now()}-${nextId++}`;

const preview = (m?: Msg) => {
  if (!m) return "";
  const who = m.from === "me" ? "You: " : "";
  if (m.product) return `${who}Shared a product`;
  if (m.image) return `${who}Sent a photo`;
  if (m.replyTo) return `${who}Replied to an update: ${m.text}`;
  return `${who}${m.text}`;
};

/** The Chat tab: updates on top, then conversations in a familiar X-style list. */
export function ChatApp() {
  const [threads, setThreads] = useState<Thread[]>(THREADS);
  const [updates, setUpdates] = useState<Update[]>(UPDATES);
  const [mine, setMine] = useState<Update | null>(null);
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const [tab, setTab] = useState<Tab>("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [viewer, setViewer] = useState<{ list: Update[]; index: number } | null>(null);
  const [compose, setCompose] = useState(false);
  const [typing, setTyping] = useState<string | null>(null);
  const updateInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      setSeen(new Set(JSON.parse(window.localStorage.getItem(SEEN_KEY) ?? "[]")));
    } catch {
      /* ignore */
    }
  }, []);

  // Phone back button closes the open chat or update
  useEffect(() => {
    const onPop = () => {
      setOpen(null);
      setViewer(null);
      setCompose(false);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const pushLayer = () => window.history.pushState({ plugsyChat: true }, "");
  const closeLayer = () => window.history.back();

  const markSeen = useCallback((id: string) => {
    setSeen((s) => {
      if (s.has(id)) return s;
      const n = new Set(s).add(id);
      window.localStorage.setItem(SEEN_KEY, JSON.stringify([...n]));
      return n;
    });
  }, []);

  function openThread(id: string, push = true) {
    setThreads((ts) => ts.map((t) => (t.id === id ? { ...t, unread: 0 } : t)));
    setOpen(id);
    if (push) pushLayer();
  }

  function startWith(who: Person) {
    setCompose(false);
    setThreads((ts) => (ts.some((t) => t.id === who.id) ? ts : [{ id: who.id, who, messages: [], unread: 0, time: "now" }, ...ts]));
    setOpen(who.id);
  }

  function send(id: string, msg: Omit<Msg, "id" | "from" | "time">) {
    const m: Msg = { id: uid(), from: "me", time: "Just now", ...msg };
    setThreads((ts) => {
      const t = ts.find((x) => x.id === id);
      if (!t) return ts;
      const updated = { ...t, messages: [...t.messages, m], time: "now" };
      return [updated, ...ts.filter((x) => x.id !== id)];
    });
    // Support answers automatically in this preview
    if (id === "support") {
      setTyping("support");
      window.setTimeout(() => {
        setTyping(null);
        setThreads((ts) =>
          ts.map((t) =>
            t.id === "support"
              ? {
                  ...t,
                  messages: [
                    ...t.messages,
                    { id: uid(), from: "them", time: "Just now", text: "Thanks for reaching out. An agent has your message and will reply here shortly." },
                  ],
                }
              : t,
          ),
        );
      }, 1600);
    }
  }

  function replyToUpdate(u: Update, slide: number, text: string) {
    const who = u.who;
    setViewer(null);
    setThreads((ts) => (ts.some((t) => t.id === who.id) ? ts : [{ id: who.id, who, messages: [], unread: 0, time: "now" }, ...ts]));
    send(who.id, { text, replyTo: u.slides[slide].text || "Photo" });
    openThread(who.id, false);
  }

  function addMyUpdate(files: FileList | null) {
    const f = files?.[0];
    if (!f) return;
    const slide = { src: URL.createObjectURL(f), text: "", time: "now" };
    setMine((m) => (m ? { ...m, slides: [...m.slides, slide] } : { id: "mine", who: ME, slides: [slide] }));
  }

  // Unseen updates first, like most apps
  const ordered = useMemo(() => [...updates].sort((a, b) => Number(seen.has(a.id)) - Number(seen.has(b.id))), [updates, seen]);

  const requests = threads.filter((t) => t.request);
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return threads
      .filter((t) => (tab === "requests" ? t.request : !t.request))
      .filter((t) => (tab === "unread" ? t.unread > 0 : true))
      .filter((t) => !needle || [t.who.name, t.who.handle, ...t.messages.map((m) => m.text ?? "")].some((s) => s.toLowerCase().includes(needle)))
      .sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));
  }, [threads, tab, q]);

  const current = threads.find((t) => t.id === open) ?? null;
  const unreadCount = threads.filter((t) => !t.request && t.unread > 0).length;

  return (
    <div className="mx-auto max-w-[600px] pb-28 pt-[max(18px,env(safe-area-inset-top))] lg:my-6 lg:grid lg:h-[calc(100dvh-64px-48px)] lg:max-w-none lg:grid-cols-[400px_minmax(0,1fr)] lg:overflow-hidden lg:rounded-[28px] lg:bg-surface lg:p-0 lg:ring-1 lg:ring-line">
      {/* Desktop: the list on the left, the open conversation on the right */}
      <div className="no-scrollbar lg:overflow-y-auto lg:border-r lg:border-line lg:bg-bg lg:pb-4 lg:pt-6">
      {/* Header */}
      <header className="rise flex items-center justify-between gap-3 px-[22px]">
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/" aria-label="Plugsy home" className="logo-tile grid size-10 shrink-0 place-items-center rounded-[12px] lg:hidden">
            <LogoMark className="h-[15px]" />
          </Link>
          <div className="min-w-0 leading-tight">
            <h1 className="sr-only">Chat</h1>
            <p className="text-[0.74rem] font-semibold text-ink lg:text-[1.35rem] lg:tracking-[-0.02em]">Chats</p>
            <p className="truncate text-[0.58rem] text-ink-2 lg:text-[0.74rem]">Messages, updates and support</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => (setCompose(true), pushLayer())}
            aria-label="New message"
            className="hidden size-10 place-items-center rounded-full bg-deep text-white lg:grid"
          >
            <NewMessageIcon />
          </button>
          <ThemeToggle className="!size-10 bg-surface !text-ink ring-1 ring-line lg:!hidden" />
          <button
            type="button"
            onClick={() => openThread("support")}
            aria-label="Customer support"
            className="grid size-10 place-items-center rounded-full bg-surface text-ink ring-1 ring-line"
          >
            <Headset size={18} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Search */}
      <label className="rise mx-[22px] mt-5 flex h-11 items-center gap-2.5 rounded-full bg-surface px-4 ring-1 ring-line" style={{ "--d": 1 } as React.CSSProperties}>
        <MagnifyingGlass size={16} className="shrink-0 text-ink-2" aria-hidden="true" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          type="search"
          aria-label="Search messages"
          placeholder="Search messages"
          className="h-full min-w-0 flex-1 bg-transparent text-[0.74rem] text-ink outline-none placeholder:text-ink-2 doc-input lg:text-[0.84rem]"
        />
        {q ? (
          <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="text-ink-2">
            <X size={14} aria-hidden="true" />
          </button>
        ) : null}
      </label>

      {/* Updates */}
      <section aria-label="Updates" className="rise mt-5" style={{ "--d": 2 } as React.CSSProperties}>
        <div className="flex items-baseline justify-between px-[22px]">
          <h2 className="app-title text-[0.86rem] font-semibold text-ink lg:text-[0.95rem]">Updates</h2>
          <span className="text-[0.56rem] text-ink-2 lg:text-[0.68rem]">From creators you follow</span>
        </div>
        <input ref={updateInput} type="file" accept="image/*" className="sr-only" onChange={(e) => (addMyUpdate(e.target.files), (e.target.value = ""))} />
        <ul className="no-scrollbar mt-2 flex gap-3.5 overflow-x-auto px-[22px] pb-1.5 pt-1.5">
          <li className="w-[62px] shrink-0">
            <div className="relative mx-auto size-[60px]">
              {mine ? (
                <button
                  type="button"
                  onClick={() => (setViewer({ list: [mine], index: 0 }), pushLayer())}
                  aria-label="View your update"
                  className="relative block size-full overflow-hidden rounded-full ring-2 ring-deep ring-offset-2 ring-offset-bg"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={mine.slides[mine.slides.length - 1].src} alt="" className="size-full object-cover" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => updateInput.current?.click()}
                  aria-label="Add an update"
                  className="grid size-full place-items-center rounded-full border-[1.5px] border-dashed border-line-strong bg-surface text-ink-2"
                >
                  <Plus size={18} aria-hidden="true" />
                </button>
              )}
              {mine ? (
                <button
                  type="button"
                  onClick={() => updateInput.current?.click()}
                  aria-label="Add another update"
                  className="absolute -bottom-0.5 -right-0.5 grid size-5 place-items-center rounded-full bg-deep text-white ring-2 ring-bg"
                >
                  <Plus size={10} weight="bold" aria-hidden="true" />
                </button>
              ) : null}
            </div>
            <p className="mt-1.5 truncate text-center text-[0.56rem] font-medium text-ink">Your update</p>
          </li>
          {ordered.map((u, i) => {
            const isSeen = seen.has(u.id);
            return (
              <li key={u.id} className="w-[62px] shrink-0">
                <button
                  type="button"
                  onClick={() => (setViewer({ list: ordered, index: i }), pushLayer())}
                  aria-label={`${u.who.name}'s update${isSeen ? "" : ", new"}`}
                  className={`mx-auto block rounded-full ring-offset-2 ring-offset-bg transition-transform active:scale-95 ${isSeen ? "ring-[1.5px] ring-line-strong" : "ring-2 ring-deep"}`}
                >
                  <Avatar who={u.who} size={60} />
                </button>
                <p className={`mt-1.5 truncate text-center text-[0.56rem] ${isSeen ? "text-ink-2" : "font-medium text-ink"}`}>{firstName(u.who)}</p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Tabs */}
      <div role="tablist" aria-label="Filter chats" className="mt-5 flex border-b border-line px-[22px]">
        {(
          [
            ["all", "All", 0],
            ["unread", "Unread", unreadCount],
            ["requests", "Requests", requests.length],
          ] as const
        ).map(([k, name, n]) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={`relative flex flex-1 items-center justify-center gap-1.5 py-3 text-[0.72rem] transition-colors lg:text-[0.82rem] ${tab === k ? "font-semibold text-ink" : "font-medium text-ink-2"}`}
          >
            {name}
            {n ? <span className="grid h-4 min-w-4 place-items-center rounded-full bg-deep px-1 text-[0.5rem] font-bold text-white tabular">{n}</span> : null}
            {tab === k ? <span className="absolute inset-x-8 -bottom-px h-[2px] rounded-full bg-deep" /> : null}
          </button>
        ))}
      </div>

      {/* Conversations */}
      <ul>
        {list.map((t) => {
          const last = t.messages[t.messages.length - 1];
          const bold = t.unread > 0;
          return (
            <li key={t.id}>
              <button
                type="button"
                onClick={() => openThread(t.id)}
                aria-current={open === t.id ? "true" : undefined}
                className={`flex w-full items-start gap-3 px-[22px] py-3.5 text-left transition-colors active:bg-raised lg:hover:bg-raised ${open === t.id ? "lg:bg-raised lg:shadow-[inset_3px_0_0_var(--deep)]" : ""}`}
              >
                <Avatar who={t.who} size={48} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1 text-[0.74rem] leading-tight lg:text-[0.84rem]">
                    <span className="truncate font-semibold text-ink">{t.who.name}</span>
                    {t.who.verified ? <Verified size={14} /> : null}
                    <span className="truncate text-ink-2">@{t.who.handle}</span>
                    <span className="shrink-0 text-ink-2">· {t.time}</span>
                    {t.pinned ? <PushPin size={12} weight="fill" className="ml-auto shrink-0 text-ink-2" aria-label="Pinned" /> : null}
                  </span>
                  <span className="mt-1 flex items-center gap-2">
                    <span className={`line-clamp-1 flex-1 text-[0.7rem] leading-snug lg:text-[0.8rem] ${bold ? "font-medium text-ink" : "text-ink-2"}`}>
                      {typing === t.id ? <span className="text-deep">typing…</span> : preview(last) || "Start the conversation"}
                    </span>
                    {bold ? (
                      <span className="grid h-[18px] min-w-[18px] shrink-0 place-items-center rounded-full bg-deep px-1 text-[0.54rem] font-bold text-white tabular">
                        {t.unread}
                      </span>
                    ) : null}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {!list.length ? (
        <div className="px-10 py-14 text-center">
          <p className="text-[0.86rem] font-semibold text-ink">{tab === "requests" ? "No message requests" : q ? "No chats found" : "You're all caught up"}</p>
          <p className="mt-1 text-[0.64rem] text-ink-2">
            {tab === "requests" ? "People you haven't chatted with will show up here." : q ? "Try another name or word." : "New messages will show up here."}
          </p>
        </div>
      ) : null}

      </div>

      {/* Desktop, nothing open yet */}
      {current ? null : (
        <div className="hidden flex-col items-center justify-center px-10 text-center lg:flex">
          <span className="grid size-16 place-items-center rounded-[20px] bg-raised text-ink">
            <NewMessageIcon size={28} />
          </span>
          <p className="mt-5 text-[1.35rem] font-semibold tracking-[-0.02em] text-ink">Select a message</p>
          <p className="mt-2 max-w-[340px] text-[0.86rem] leading-relaxed text-ink-2">Pick a chat from the list, reply to an update, or start a new conversation with a creator.</p>
          <div className="mt-6 flex gap-2.5">
            <button type="button" onClick={() => (setCompose(true), pushLayer())} className="h-11 rounded-full bg-deep px-6 text-[0.84rem] font-medium text-white">
              New message
            </button>
            <button type="button" onClick={() => openThread("support")} className="h-11 rounded-full bg-bg px-6 text-[0.84rem] text-ink ring-1 ring-line">
              Contact support
            </button>
          </div>
        </div>
      )}

      {/* New message */}
      <button
        type="button"
        onClick={() => (setCompose(true), pushLayer())}
        aria-label="New message"
        className="fixed bottom-[calc(88px+env(safe-area-inset-bottom))] right-5 z-40 grid size-12 place-items-center rounded-full bg-deep text-white shadow-[0_12px_30px_-8px_rgba(31,63,208,0.6)] transition-transform active:scale-90 lg:hidden"
      >
        <NewMessageIcon />
      </button>

      {compose ? (
        <ComposeSheet
          people={[...threads.map((t) => t.who), ...updates.map((u) => u.who)].filter((p, i, a) => a.findIndex((x) => x.id === p.id) === i)}
          onPick={startWith}
          onClose={closeLayer}
        />
      ) : null}

      {current ? (
        <ChatThread
          thread={current}
          typing={typing === current.id}
          onBack={closeLayer}
          onSend={(msg) => send(current.id, msg)}
          onAccept={() => setThreads((ts) => ts.map((t) => (t.id === current.id ? { ...t, request: false } : t)))}
          onDelete={() => {
            setThreads((ts) => ts.filter((t) => t.id !== current.id));
            closeLayer();
          }}
        />
      ) : null}

      {viewer ? (
        <UpdateViewer
          list={viewer.list}
          start={viewer.index}
          onSeen={markSeen}
          onClose={closeLayer}
          onReply={replyToUpdate}
          canReply={(u) => u.who.id !== ME.id}
        />
      ) : null}
    </div>
  );
}

function ComposeSheet({ people, onPick, onClose }: { people: Person[]; onPick: (p: Person) => void; onClose: () => void }) {
  const [q, setQ] = useState("");
  const shown = people.filter((p) => `${p.name} ${p.handle}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-bg lg:grid lg:place-items-center lg:bg-black/40 lg:backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="New message">
      <div className="mx-auto flex w-full max-w-[600px] flex-1 flex-col bg-bg pt-[max(14px,env(safe-area-inset-top))] lg:h-[76vh] lg:max-w-[520px] lg:flex-none lg:overflow-hidden lg:rounded-[24px] lg:pt-4 lg:ring-1 lg:ring-line">
        <div className="flex items-center gap-3 px-[22px]">
          <button type="button" onClick={onClose} aria-label="Close" className="grid size-10 place-items-center rounded-full bg-surface text-ink ring-1 ring-line">
            <X size={16} aria-hidden="true" />
          </button>
          <p className="flex-1 text-center text-[0.76rem] font-semibold text-ink">New message</p>
          <span className="size-10" />
        </div>
        <label className="mt-4 flex items-center gap-2 border-b border-line px-[22px] pb-3">
          <span className="text-[0.72rem] text-ink-2">To:</span>
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search people"
            placeholder="Search people"
            className="h-8 flex-1 bg-transparent text-[0.74rem] text-ink outline-none placeholder:text-ink-2 doc-input"
          />
        </label>
        <ul className="flex-1 overflow-y-auto">
          {shown.map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => onPick(p)} className="flex w-full items-center gap-3 px-[22px] py-3 text-left active:bg-raised">
                <Avatar who={p} size={44} />
                <span className="min-w-0">
                  <span className="flex items-center gap-1 text-[0.74rem] font-semibold text-ink">
                    <span className="truncate">{p.name}</span>
                    {p.verified ? <Verified size={14} /> : null}
                  </span>
                  <span className="block truncate text-[0.62rem] text-ink-2">@{p.handle}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Envelope with a plus: the familiar "new message" mark */
function NewMessageIcon({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13 5H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6" />
      <path d="m3.6 7.6 8.4 5.9 3.6-2.5" />
      <path d="M19 2v6M16 5h6" />
    </svg>
  );
}
