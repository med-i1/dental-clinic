"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";

interface Side {
  src?: string;
  placeholder: string;
}

/**
 * Before/after comparison. The slider is a native range input laid over the images,
 * so it works with mouse, touch and keyboard (arrow keys) and is announced by screen readers.
 */
export function BeforeAfter({ before, after, labels, alt, dir }: { before: Side; after: Side; labels: { before: string; after: string; slider: string }; alt?: string; dir: "rtl" | "ltr" }) {
  const [pos, setPos] = useState(50);
  const id = useId();
  // In RTL the "before" image sits on the right, so the clip runs from the other edge.
  const clip = dir === "rtl" ? `inset(0 0 0 ${100 - pos}%)` : `inset(0 ${100 - pos}% 0 0)`;
  const handle = dir === "rtl" ? { right: `${pos}%` } : { left: `${pos}%` };

  // Placeholder labels sit in their own half so they don't collide under the handle.
  const render = (side: Side, tone: string, half: "start" | "end") =>
    side.src ? (
      <Image src={side.src} alt={alt ?? ""} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" draggable={false} />
    ) : (
      <div className={`flex h-full items-center ${half === "start" ? "justify-start" : "justify-end"} ${tone}`}>
        <span className="placeholder-text w-1/2 px-6 text-center text-sm">{side.placeholder}</span>
      </div>
    );

  return (
    <div className="relative aspect-[4/3] select-none overflow-hidden rounded-lg border border-line" dir={dir}>
      <div className="absolute inset-0">{render(after, "bg-[#f6f9fa]", "end")}</div>
      <div className="absolute inset-0" style={{ clipPath: clip }}>
        {render(before, "bg-[#e2e9ed]", "start")}
      </div>

      <span className="pointer-events-none absolute top-3 start-3 rounded-sm bg-navy/85 px-2 py-0.5 text-xs font-semibold text-white">{labels.before}</span>
      <span className="pointer-events-none absolute top-3 end-3 rounded-sm bg-white/90 px-2 py-0.5 text-xs font-semibold text-navy">{labels.after}</span>

      <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(18,48,74,0.15)] rtl:translate-x-1/2" style={handle}>
        <span className="absolute top-1/2 left-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy shadow-md">
          <ChevronsLeftRight className="size-5" aria-hidden="true" />
        </span>
      </div>

      <label htmlFor={id} className="sr-only">
        {labels.slider}
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-valuetext={`${pos}%`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        style={{ direction: dir }}
      />
    </div>
  );
}
