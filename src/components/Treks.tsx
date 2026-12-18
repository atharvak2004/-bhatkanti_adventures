"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import Link from "next/link";
import { trips } from "@/lib/data";
import { TripCard } from "./TripCard";

// Topographic contour rings for the background
const contours = Array.from({ length: 9 }, (_, i) => {
  const r = 60 + i * 55;
  const pts = Array.from({ length: 49 }, (_, k) => {
    const a = (k / 48) * Math.PI * 2;
    const wobble = 1 + 0.08 * Math.sin(a * 3 + i) + 0.05 * Math.cos(a * 5 - i * 0.7);
    return `${(500 + Math.cos(a) * r * 1.3 * wobble).toFixed(1)},${(500 + Math.sin(a) * r * wobble).toFixed(1)}`;
  });
  return `M${pts.join(" L")} Z`;
});

const upcoming = trips.filter((t) => t.status !== "soon").slice(0, 6);

export default function Treks() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  // Arrow state and progress bar follow the track's own scroll position
  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const p = max > 0 ? el.scrollLeft / max : 1;
    root.current?.querySelector<HTMLElement>("[data-trek-progress]")?.style.setProperty("--p", String(p));
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
  }, []);

  useEffect(() => {
    const el = track.current!;
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  // Drag to scroll with a mouse; touch and trackpads scroll natively
  useEffect(() => {
    const el = track.current!;
    let startX = 0;
    let startLeft = 0;
    let dragging = false;
    let moved = false;

    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 6) {
        moved = true;
        el.setPointerCapture(e.pointerId);
        el.dataset.dragging = "";
      }
      if (moved) el.scrollLeft = startLeft - dx;
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      if (!moved) return;
      delete el.dataset.dragging;
      // Settle on the nearest card once snapping is back on
      const card = el.querySelector<HTMLElement>("[data-slide]");
      const step = card ? card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth;
      el.scrollTo({ left: Math.round(el.scrollLeft / step) * step, behavior: "smooth" });
    };
    // A drag shouldn't also open the card under the pointer
    const click = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("click", click, true);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("click", click, true);
    };
  }, []);

  const page = (dir: 1 | -1) => {
    const el = track.current!;
    const card = el.querySelector<HTMLElement>("[data-slide]");
    const gap = parseFloat(getComputedStyle(el).columnGap || "0");
    const step = card ? card.offsetWidth + gap : el.clientWidth;
    // Move by as many whole cards as fit on screen
    const perView = Math.max(1, Math.floor((el.clientWidth + gap) / step));
    el.scrollBy({ left: dir * step * perView, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from("[data-treks-intro] > *", {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });

      gsap.from("[data-slide]", {
        x: 120,
        opacity: 0,
        duration: 1.1,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: { trigger: track.current, start: "top 85%" },
      });

      gsap.to("[data-contours]", {
        rotate: 25,
        scale: 1.15,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: root },
  );

  const arrow =
    "grid size-12 place-items-center rounded-full border border-forest/20 text-forest transition enabled:hover:border-ember enabled:hover:bg-ember enabled:hover:text-bone disabled:opacity-30 md:size-14";

  return (
    <section ref={root} id="treks" className="relative overflow-hidden bg-sand pb-20 pt-32 text-forest md:pb-28 md:pt-44">
      {/* Dark ridge carried over from the hero, so the page steps down off the mountain */}
      <svg
        className="pointer-events-none absolute inset-x-0 top-0 h-16 w-full md:h-24"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M0 0 H1440 V38 L1330 62 L1250 44 L1160 74 L1060 52 L960 80 L880 58 L780 70 L690 40 L600 66 L500 50 L410 78 L320 56 L220 72 L130 48 L0 68 Z"
          fill="#0c0a09"
        />
      </svg>

      <svg
        data-contours
        viewBox="0 0 1000 1000"
        className="pointer-events-none absolute -right-[20%] top-1/2 w-[110vmax] -translate-y-1/2 opacity-[0.12]"
        aria-hidden
      >
        {contours.map((d, i) => (
          <path key={i} d={d} fill="none" stroke="#0c0a09" strokeWidth="1.4" />
        ))}
      </svg>

      <div className="relative mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-8 px-5 md:px-8">
        <div data-treks-intro className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-ember">Winter season · 2026–27</p>
          <h2 className="mt-5 font-display text-6xl font-semibold leading-[0.9] tracking-tight md:text-8xl">
            Upcoming <span className="font-brush">bhatkanti</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-forest/70">
            Forts, peaks and starry campsites. Pick a weekend, pack light, and leave the planning to us.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button type="button" onClick={() => page(-1)} disabled={edge.start} aria-label="Previous trips" className={arrow}>
            <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden>
              <path d="M19 7 H2 M7 1 L1 7 L7 13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
          <button type="button" onClick={() => page(1)} disabled={edge.end} aria-label="Next trips" className={arrow}>
            <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden>
              <path d="M1 7 H18 M13 1 L19 7 L13 13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* The slider. Its side padding lines the first card up with the heading. */}
      <div
        ref={track}
        tabIndex={0}
        role="region"
        aria-label="Upcoming trips"
        className="relative mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain px-5 pb-6 pt-2 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember md:mt-16 md:cursor-grab md:gap-6 md:px-[max(2rem,calc((100vw-80rem)/2+2rem))] md:scroll-px-[max(2rem,calc((100vw-80rem)/2+2rem))] [&::-webkit-scrollbar]:hidden data-[dragging]:cursor-grabbing data-[dragging]:snap-none data-[dragging]:select-none scroll-px-5 [&[data-dragging]_a]:pointer-events-none"
      >
        {upcoming.map((t) => (
          <div key={t.slug} data-slide className="flex w-[82vw] shrink-0 snap-start sm:w-[360px] md:w-[380px]">
            <TripCard trip={t} className="w-full" />
          </div>
        ))}

        <div data-slide className="flex w-[82vw] shrink-0 snap-start sm:w-[360px] md:w-[380px]">
          <div className="flex w-full flex-col justify-center rounded-[28px] bg-forest p-8 text-sand md:p-10">
            <p className="font-marathi text-3xl text-sun">आणखी भटकंती</p>
            <h3 className="mt-4 font-display text-4xl leading-tight text-bone">{trips.length} trips this season</h3>
            <p className="mt-4 text-sm leading-relaxed text-sand/70">
              Night treks, camping weekends, heritage walks and monsoon trails. Filter by difficulty, month or type.
            </p>
            <Link
              href="/trips"
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-ember px-6 py-3 text-sm font-semibold text-bone transition hover:bg-sun hover:text-ink"
            >
              See all trips →
            </Link>
            <Link href="/contact" className="mt-4 text-sm text-sand/70 underline-offset-4 hover:text-bone hover:underline">
              Planning a private group trek?
            </Link>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-6 flex max-w-7xl items-center gap-5 px-5 md:px-8">
        <div className="h-px flex-1 bg-forest/15">
          <div data-trek-progress className="h-full origin-left bg-ember [--p:0] [transform:scaleX(max(var(--p),0.08))]" />
        </div>
        <Link href="/trips" className="text-xs font-semibold uppercase tracking-[0.3em] text-forest/60 hover:text-ember">
          All trips →
        </Link>
      </div>
    </section>
  );
}
