"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import type { Photo } from "@/lib/photos";
import { PhotoImg } from "./PhotoImg";

type Props = {
  photos: Photo[];
  title?: string;
  eyebrow?: string;
  /** "dark" for forest backgrounds, "light" for sand/bone */
  tone?: "dark" | "light";
};

/** Masonry photo grid that opens a full-screen lightbox. */
export default function Gallery({ photos, title = "Gallery", eyebrow = "From the trail", tone = "dark" }: Props) {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const dark = tone === "dark";

  // Each tile unmasks from the bottom as it scrolls in
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>("[data-tile]").forEach((tile, i) => {
        gsap.fromTo(
          tile,
          { clipPath: "inset(100% 0% 0% 0% round 24px)", y: 40 },
          {
            clipPath: "inset(0% 0% 0% 0% round 24px)",
            y: 0,
            duration: 1.1,
            delay: (i % 3) * 0.08,
            ease: "power4.out",
            scrollTrigger: { trigger: tile, start: "top 92%" },
          },
        );
      });
      gsap.from("[data-gallery-head] > *", {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: "[data-gallery-head]", start: "top 85%" },
      });
    },
    { scope: root },
  );

  if (photos.length === 0) return null;

  return (
    <section
      ref={root}
      className={`px-5 py-24 md:px-8 md:py-32 ${dark ? "bg-forest text-sand" : "bg-sand text-forest"}`}
      aria-label={title}
    >
      <div className="mx-auto max-w-7xl">
        <div data-gallery-head className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-ember">
              <span className="h-px w-8 bg-current" />
              {eyebrow}
            </p>
            <h2 className={`mt-4 font-display text-5xl font-semibold uppercase md:text-7xl ${dark ? "text-bone" : ""}`}>
              {title}
            </h2>
          </div>
          <p className={`text-sm ${dark ? "text-sand/50" : "text-forest/50"}`}>
            {photos.length} photos · tap to enlarge
          </p>
        </div>

        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {photos.map((p, i) => (
            <button
              key={p.file}
              type="button"
              data-tile
              onClick={() => setOpen(i)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-3xl bg-moss text-left"
              style={{ aspectRatio: p.w && p.h ? `${p.w} / ${Math.min(p.h, p.w * 1.5)}` : "4 / 3" }}
              aria-label={`Open photo: ${p.alt}`}
            >
              <PhotoImg
                photo={p}
                width={960}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute inset-x-4 bottom-4 translate-y-3 text-sm text-bone opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {p.alt}
              </span>
              <span className="absolute right-4 top-4 grid size-10 scale-75 place-items-center rounded-full bg-ember text-lg text-bone opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100">
                +
              </span>
            </button>
          ))}
        </div>
      </div>

      {open !== null && <Lightbox photos={photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}

function Lightbox({
  photos,
  index,
  onIndex,
  onClose,
}: {
  photos: Photo[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const dir = useRef(1);
  const photo = photos[index];

  const go = useCallback(
    (step: number) => {
      dir.current = step;
      onIndex((index + step + photos.length) % photos.length);
    },
    [index, onIndex, photos.length],
  );

  const close = useCallback(() => {
    if (prefersReducedMotion() || !box.current) return onClose();
    gsap.to(box.current, { opacity: 0, duration: 0.25, onComplete: onClose });
  }, [onClose]);

  // Keyboard controls, scroll lock and focus
  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      prevFocus?.focus();
    };
  }, [close, go]);

  // Open animation once, then slide between photos
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(box.current, { opacity: 0, duration: 0.3 });
    },
    { scope: box },
  );
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-lightbox-photo]",
        { xPercent: 8 * dir.current, opacity: 0, scale: 0.96 },
        { xPercent: 0, opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" },
      );
    },
    { scope: box, dependencies: [index] },
  );

  return (
    <div
      ref={box}
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
      className="fixed inset-0 z-[90] flex flex-col bg-ink/95 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="flex items-center justify-between px-5 py-4 text-sm text-sand/70 md:px-8">
        <span className="font-display tracking-[0.2em]">
          {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
        </span>
        <button
          ref={closeBtn}
          type="button"
          onClick={close}
          className="grid size-11 place-items-center rounded-full border border-sand/20 text-xl text-bone transition hover:border-ember hover:bg-ember"
          aria-label="Close gallery"
        >
          ×
        </button>
      </div>

      <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && close()}>
        <div key={photo.file} data-lightbox-photo className="absolute inset-4 md:inset-x-24 md:inset-y-2">
          <PhotoImg photo={photo} width={1920} fit="contain" sizes="100vw" />
        </div>
        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-ink/60 text-xl text-bone backdrop-blur transition hover:bg-ember md:left-6"
              aria-label="Previous photo"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-ink/60 text-xl text-bone backdrop-blur transition hover:bg-ember md:right-6"
              aria-label="Next photo"
            >
              →
            </button>
          </>
        )}
      </div>

      <div className="px-5 pb-6 pt-3 text-center md:px-8">
        <p className="text-bone">{photo.alt}</p>
        {photo.credit && <p className="mt-1 text-xs text-sand/50">Photo: {photo.credit} · Wikimedia Commons</p>}
      </div>
    </div>
  );
}
