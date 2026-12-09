import { SealCheck } from "@phosphor-icons/react";
import Image from "next/image";
import { photoSrc } from "@/lib/photos";
import { LogoMark } from "../logo-mark";
import type { Person } from "./chat-data";

export function Avatar({ who, size = 48 }: { who: Person; size?: number }) {
  if (who.logo) {
    return (
      <span className="logo-tile grid shrink-0 place-items-center rounded-full" style={{ width: size, height: size }}>
        <LogoMark className="h-[34%]" />
      </span>
    );
  }
  return (
    <span className="relative block shrink-0 overflow-hidden rounded-full bg-raised" style={{ width: size, height: size }}>
      {who.photo ? <Image src={photoSrc(who.photo)} alt="" fill sizes={`${size * 2}px`} className="object-cover" /> : null}
    </span>
  );
}

export function Verified({ size = 15 }: { size?: number }) {
  return <SealCheck size={size} weight="fill" className="shrink-0 text-deep" aria-label="Verified" />;
}
