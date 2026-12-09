"use client";

import { useSyncExternalStore } from "react";

// Preview only: there is no real account system in this front end yet. Finishing the sign-in form
// saves a demo profile on this device so the app can show the signed-in state (avatar instead of logo).
const KEY = "plugsy-demo-user";
const EVENT = "plugsy-demo-user";

export type DemoUser = { name: string; initials: string };

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

const snapshot = () => localStorage.getItem(KEY);

export function useDemoUser(): DemoUser | null {
  const raw = useSyncExternalStore(subscribe, snapshot, () => null);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as DemoUser;
  } catch {
    return null;
  }
}

export function saveDemoUser(name: string) {
  const clean = name.trim() || "Creator";
  const initials = clean
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
  localStorage.setItem(KEY, JSON.stringify({ name: clean, initials }));
  window.dispatchEvent(new Event(EVENT));
}

export function clearDemoUser() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(EVENT));
}
