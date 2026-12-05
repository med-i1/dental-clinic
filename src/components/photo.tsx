import Image from "next/image";
import type { Photo as PhotoData } from "@/content/media";
import type { Locale } from "@/i18n/config";

/** next/image wrapper that labels stock photography so it isn't taken for the clinic itself. */
export function Photo({ photo, locale, stockLabel, sizes, priority = false, className = "", captionAt = "bottom" }: { photo: PhotoData; locale: Locale; stockLabel: string; sizes: string; priority?: boolean; className?: string; captionAt?: "top" | "bottom" }) {
  return (
    <figure className={`relative overflow-hidden bg-surface ${className}`}>
      <Image src={photo.src} alt={photo.alt[locale]} fill sizes={sizes} priority={priority} className="object-cover" />
      {photo.stock && (
        <figcaption className={`absolute ${captionAt === "top" ? "top-2" : "bottom-2"} end-2 rounded-sm bg-white/85 px-1.5 py-0.5 text-[0.7rem] leading-tight text-muted`}>
          {stockLabel}
        </figcaption>
      )}
    </figure>
  );
}
