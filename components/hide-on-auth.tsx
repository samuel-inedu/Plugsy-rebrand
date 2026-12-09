"use client";

import { usePathname } from "next/navigation";

const AUTH_ROUTES = ["/signin", "/signup"];

/** Sign-in screens are standalone: no site header or footer. */
export function HideOnAuth({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return AUTH_ROUTES.includes(pathname) ? null : <>{children}</>;
}
