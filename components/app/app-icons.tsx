/** One-link: a bio page with an avatar and two link rows. Solid, 24×24, currentColor. */
export function OneLinkIcon({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M7.2 2h9.6A3.2 3.2 0 0 1 20 5.2v13.6a3.2 3.2 0 0 1-3.2 3.2H7.2A3.2 3.2 0 0 1 4 18.8V5.2A3.2 3.2 0 0 1 7.2 2M12 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-3.6 6.5a1.25 1.25 0 0 0 0 2.5h7.2a1.25 1.25 0 0 0 0-2.5zm0 4a1.25 1.25 0 0 0 0 2.5h7.2a1.25 1.25 0 0 0 0-2.5z"
      />
    </svg>
  );
}
