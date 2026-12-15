"use client";

import { useRef } from "react";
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

export default function Treks() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const track = root.current!.querySelector<HTMLElement>("[data-track]")!;

      {
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.to(track, { x: () => -distance() }, 0).fromTo("[data-trek-progress]", { scaleX: 0 }, { scaleX: 1 }, 0);

        gsap.utils.toArray<HTMLElement>("[data-card]").forEach((card) => {
          gsap.from(card, {
            yPercent: 18,
            rotate: 4,
            opacity: 0.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              containerAnimation: tl,
              start: "left 100%",
              end: "left 65%",
              scrub: true,
            },
          });
          // Photo drifts sideways inside its frame as the card travels
          gsap.fromTo(
            card.querySelector("img"),
            { xPercent: -4 },
            {
              xPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: tl,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });

        gsap.to("[data-contours]", {
          rotate: 25,
          scale: 1.15,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: () => `+=${distance() + window.innerHeight * 2}`,
            scrub: true,
          },
        });
      }

      gsap.from("[data-treks-intro] > *", {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="treks" className="relative h-svh overflow-hidden bg-sand text-forest">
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

      <div className="relative flex h-full items-center">
        <div data-track className="flex items-stretch gap-5 px-5 md:gap-8 md:px-16">
          <div data-treks-intro className="flex w-[82vw] shrink-0 flex-col justify-center sm:w-[420px] md:mr-10">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-ember">Winter season · 2026–27</p>
            <h2 className="mt-5 font-display text-6xl font-semibold leading-[0.9] tracking-tight md:text-8xl">
              Upcoming
              <br />
              <span className="font-brush">bhatkanti</span>
            </h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-forest/70">
              Forts, peaks and starry campsites. Pick a weekend, pack light, and leave the planning to us.
            </p>
            <p className="mt-10 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-forest/50">
              Keep scrolling
              <svg width="40" height="10" viewBox="0 0 40 10" aria-hidden>
                <path d="M0 5 H38 M33 1 L38 5 L33 9" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </p>
          </div>

          {trips
            .filter((t) => t.status !== "soon")
            .slice(0, 6)
            .map((t) => (
              <TripCard key={t.slug} trip={t} className="w-[82vw] shrink-0 sm:w-[380px]" />
            ))}

          <div className="flex w-[82vw] shrink-0 flex-col justify-center rounded-[28px] bg-forest p-8 text-sand sm:w-[380px] md:p-10">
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

      <div className="absolute inset-x-5 bottom-8 h-px bg-forest/15 md:inset-x-16">
        <div data-trek-progress className="h-full origin-left scale-x-0 bg-ember" />
      </div>
    </section>
  );
}
