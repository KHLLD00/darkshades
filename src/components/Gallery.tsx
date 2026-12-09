"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Photo } from "./Photo";
import manifest from "@/data/photos.generated.json";
import type { PhotoSlug } from "@/data/collections";

export function Gallery({ photos }: { photos: readonly PhotoSlug[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length],
  );
  const close = useCallback(() => {
    setOpen(null);
    trigger.current?.focus();
  }, []);

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const current = open === null ? null : photos[open];
  const p = current ? manifest[current] : null;

  return (
    <>
      <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
        {photos.map((slug, i) => (
          <li
            key={slug}
            className={photos.length % 2 === 1 && i === photos.length - 1 ? "md:col-span-2 md:mx-auto md:w-[calc(50%-12px)]" : undefined}
          >
            <button
              type="button"
              className="group block w-full cursor-zoom-in text-left"
              aria-label={`Open photo ${i + 1} of ${photos.length}`}
              onClick={(e) => {
                trigger.current = e.currentTarget;
                setOpen(i);
              }}
            >
              <Photo slug={slug} sizes="(min-width:768px) 50vw, 100vw" />
            </button>
          </li>
        ))}
      </ul>

      {current && p && open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-50 flex flex-col bg-ink text-paper"
          onClick={close}
        >
          <div className="flex h-[72px] shrink-0 items-center justify-between px-[var(--margin)]" onClick={(e) => e.stopPropagation()}>
            <span className="label text-taupe">{open + 1} / {photos.length}</span>
            <button ref={closeRef} type="button" className="label h-12 px-2" onClick={close}>Close</button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-[var(--margin)] pb-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/photos/${current}-${p.widths[p.widths.length - 1]}.webp`}
              srcSet={p.widths.map((w) => `/photos/${current}-${w}.webp ${w}w`).join(", ")}
              sizes="100vw"
              alt={p.alt}
              className="max-h-full max-w-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            {photos.length > 1 && (
              <>
                <button type="button" aria-label="Previous photo" className="label absolute left-2 top-1/2 h-12 -translate-y-1/2 px-3 md:left-6" onClick={(e) => { e.stopPropagation(); step(-1); }}>Prev</button>
                <button type="button" aria-label="Next photo" className="label absolute right-2 top-1/2 h-12 -translate-y-1/2 px-3 md:right-6" onClick={(e) => { e.stopPropagation(); step(1); }}>Next</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
