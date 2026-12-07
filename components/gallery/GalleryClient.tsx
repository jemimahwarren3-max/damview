"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import type { GalleryItem, GalleryCategory } from "@/types";

const LABELS: Record<GalleryCategory, string> = {
  accommodation: "Accommodation",
  pool: "Pool",
  restaurant: "Restaurant",
  gym: "Gym",
  waterfront: "Waterfront",
  activities: "Activities",
  events: "Events",
  general: "General",
};

type Filter = GalleryCategory | "all";

export function GalleryClient({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<Filter>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const categories = Array.from(new Set(items.map((i) => i.category))) as GalleryCategory[];
  const filtered = active === "all" ? items : items.filter((i) => i.category === active);

  const close = useCallback(() => setLightbox(null), []);
  const prev = useCallback(() =>
    setLightbox((n) => (n !== null ? (n - 1 + filtered.length) % filtered.length : null)),
    [filtered.length]
  );
  const next = useCallback(() =>
    setLightbox((n) => (n !== null ? (n + 1) % filtered.length : null)),
    [filtered.length]
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, prev, next]);

  const btnBase =
    "px-5 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] transition-colors";

  return (
    <>
      {/* filter tabs */}
      <div className="flex flex-wrap gap-2 pb-10">
        {(["all", ...categories] as Filter[]).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => { setActive(cat); setLightbox(null); }}
            className={
              active === cat
                ? `${btnBase} bg-forest text-cream`
                : `${btnBase} border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-cream`
            }
          >
            {cat === "all" ? "All" : LABELS[cat]}
          </button>
        ))}
      </div>

      {/* grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-label={`View ${item.caption ?? LABELS[item.category]}`}
            onClick={() => setLightbox(i)}
            className="group relative aspect-square overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
          >
            <Image
              src={item.url}
              alt={item.caption ?? LABELS[item.category]}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw"
            />
            <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/20" />
            {item.caption && (
              <span className="absolute inset-x-0 bottom-0 bg-ink/60 px-2 py-1.5 text-center font-sans text-[12px] text-cream">
                {item.caption}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* lightbox */}
      {lightbox !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo lightbox"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95"
          onClick={close}
        >
          {/* prev */}
          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-cream/60 transition-colors hover:text-cream"
          >
            &larr;
          </button>

          {/* image */}
          <div
            className="relative mx-16 max-h-[85vh] max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filtered[lightbox].url}
              alt={filtered[lightbox].caption ?? LABELS[filtered[lightbox].category]}
              width={1200}
              height={800}
              className="max-h-[80vh] w-full object-contain"
              sizes="90vw"
            />
            {filtered[lightbox].caption && (
              <p className="mt-3 text-center font-sans text-[13px] text-cream/60">
                {filtered[lightbox].caption}
              </p>
            )}
          </div>

          {/* next */}
          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-cream/60 transition-colors hover:text-cream"
          >
            &rarr;
          </button>

          {/* close */}
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={close}
            className="absolute right-5 top-5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-cream/50 transition-colors hover:text-cream"
          >
            Close
          </button>

          {/* counter */}
          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 font-sans text-[11px] text-cream/35">
            {lightbox + 1} / {filtered.length}
          </span>
        </div>
      )}
    </>
  );
}
