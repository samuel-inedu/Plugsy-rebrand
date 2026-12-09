"use client";

import { SignOut } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";
import { clearDemoUser, useDemoUser } from "@/lib/demo-user";
import { LogoMark } from "../logo-mark";

/** Top-left of the app: the Plugsy mark when signed out, the user's avatar once signed in. */
export function AppGreeting({ subtitle = "What would you like to do today?" }: { subtitle?: string }) {
  const user = useDemoUser();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex min-w-0 items-center gap-2.5">
      {user ? (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={`Account menu for ${user.name}`}
          className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-[0.72rem] font-semibold text-bg"
        >
          {user.initials}
        </button>
      ) : (
        <Link href="/" aria-label="Plugsy home" className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-bg">
          <LogoMark className="h-[15px]" />
        </Link>
      )}
      <div className="min-w-0 leading-tight">
        <p className="truncate text-[0.82rem] font-semibold text-ink">{user ? `Hello, ${user.name.split(" ")[0]}` : "Welcome to Plugsy"}</p>
        <p className="truncate text-[0.7rem] text-ink-2">{subtitle}</p>
      </div>

      {user && open ? (
        <div className="absolute left-0 top-11 z-40 w-48 rounded-[12px] bg-surface p-1.5 shadow-lift ring-1 ring-line">
          <p className="truncate px-2.5 py-2 text-[0.75rem] text-ink-2">{user.name}</p>
          <button
            type="button"
            onClick={() => (clearDemoUser(), setOpen(false))}
            className="flex min-h-10 w-full items-center gap-2 rounded-[9px] px-2.5 text-[0.82rem] text-ink hover:bg-raised"
          >
            <SignOut size={16} aria-hidden="true" /> Sign out
          </button>
        </div>
      ) : null}
    </div>
  );
}
