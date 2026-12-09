/** "/signin/" and "/signin" are the same page (GitHub Pages adds the trailing slash). */
export function cleanPath(pathname: string | null): string {
  if (!pathname) return "/";
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
}
