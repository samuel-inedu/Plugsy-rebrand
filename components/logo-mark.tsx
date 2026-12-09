import { BOWL, MARK_VIEWBOX, PLUG } from "./logo-paths";

/** The Plugsy mark on its own, no wordmark. Inherits colour from `currentColor`. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={`w-auto ${className}`} fill="currentColor" fillRule="evenodd" aria-hidden="true">
      <path d={BOWL} />
      <path d={PLUG} />
    </svg>
  );
}
