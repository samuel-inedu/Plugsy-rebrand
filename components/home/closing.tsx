import Image from "next/image";
import Link from "next/link";
import { LIVE } from "@/lib/api";
import { photoSrc } from "@/lib/photos";

export function Closing() {
  return (
    <section className="px-3 pb-3 sm:px-4 sm:pb-4" aria-labelledby="closing-title">
      <div className="relative isolate mx-auto flex min-h-[78svh] max-w-[1400px] items-end overflow-hidden rounded-[var(--radius-panel)] bg-band">
        <Image src={photoSrc("lekkiBridge")} alt="" fill sizes="(min-width: 1400px) 1400px, 100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(6,13,43,.94)_0%,rgba(6,13,43,.55)_45%,rgba(6,13,43,.15)_100%)]" />
        <div className="wrap pb-14 pt-40 sm:pb-20">
          <h2 id="closing-title" className="max-w-3xl text-[clamp(2.6rem,6.4vw,5.2rem)] font-extrabold leading-[0.98] text-white">
            Turn your work into something people can buy.
          </h2>
          <p className="mt-6 max-w-md text-lg text-white/80">Join Plugsy free. Open your store, build your portfolio and keep every payment in one place.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="/signup" className="btn btn-primary h-14 px-7 text-base">Create free account</a>
            <Link href="/marketplace" className="btn h-14 border border-white/30 px-7 text-base text-white hover:border-white">Browse the marketplace</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
