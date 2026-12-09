"use client";

// Unsplash's CDN resizes and converts to AVIF/WebP itself, so phones download small files.
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("https://images.unsplash.com/")) {
    return `${src}?w=${width}&q=${quality ?? 70}&auto=format&fit=crop`;
  }
  return src;
}
