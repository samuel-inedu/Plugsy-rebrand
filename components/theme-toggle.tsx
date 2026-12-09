"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const dark = mounted && resolvedTheme === "dark";
  const label = mounted ? `Switch to ${dark ? "light" : "dark"} mode` : "Switch colour mode";

  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={label}
      title={label}
      className={`relative grid size-11 place-items-center rounded-full text-ink-2 transition-colors hover:bg-raised hover:text-ink ${className}`}
    >
      <Sun size={20} weight="regular" className={`absolute transition-[opacity,transform] duration-300 ${dark ? "scale-50 rotate-90 opacity-0" : "scale-100 opacity-100"}`} />
      <Moon size={20} weight="regular" className={`absolute transition-[opacity,transform] duration-300 ${dark ? "scale-100 opacity-100" : "scale-50 -rotate-90 opacity-0"}`} />
    </button>
  );
}
