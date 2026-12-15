"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { stats } from "@/lib/data";
import { photos } from "@/lib/photos";
import { PhotoImg } from "./PhotoImg";

export default function Story() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const counters = gsap.utils.toArray<HTMLElement>("[data-count]");

      if (prefersReducedMotion()) {
        counters.forEach((el) => (el.textContent = Number(el.dataset.count).toLocaleString("en-IN")));
        return;
      }

      const split = SplitText.create("[data-manifesto]", { type: "words" });
      gsap.fromTo(
        split.words,
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: {
            trigger: "[data-manifesto]",
            start: "top 80%",
            end: "bottom 45%",
            scrub: true,
          },
        },
      );

      gsap.from("[data-story-label] > *", {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: "[data-story-label]", start: "top 85%" },
      });

      counters.forEach((el) => {
        const target = Number(el.dataset.count);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = Math.round(obj.v).toLocaleString("en-IN")),
        });
      });

      // Collage: each photo unmasks, then moves at its own speed
      gsap.utils.toArray<HTMLElement>("[data-collage]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(30% 10% 30% 10% round 24px)", opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0% round 24px)",
            opacity: 1,
            duration: 1.4,
            ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          },
        );
        gsap.to(el, {
          yPercent: -Number(el.dataset.speed) * 100,
          ease: "none",
          scrollTrigger: { trigger: "[data-collage-wrap]", start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      gsap.from("[data-stat]", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: "[data-stats]", start: "top 85%" },
      });

      gsap.fromTo(
        "[data-stats-line]",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.4,
          ease: "power3.inOut",
          scrollTrigger: { trigger: "[data-stats]", start: "top 85%" },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="story" className="relative bg-forest px-5 pb-28 pt-24 md:px-8 md:pb-40 md:pt-32">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-12">
        <div data-story-label className="md:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-ember">Our story</p>
          <p className="mt-4 max-w-56 text-sm leading-relaxed text-sand/60">
            A community of weekend wanderers, born on the ridgelines of Maharashtra.
          </p>
        </div>
        <p
          data-manifesto
          className="font-display text-3xl leading-[1.15] text-bone md:col-span-9 md:text-5xl lg:text-6xl"
        >
          We think the Sahyadris are best met on foot, on monsoon-soaked ridges, in centuries-old forts and on
          nights spent counting stars from a cave. Nobody races to the top. We stop for chai at the base village,
          the stranger next to you is a friend by the summit, and everyone rides home with stories.
        </p>
      </div>

      <div data-collage-wrap className="relative mx-auto mt-24 grid max-w-7xl grid-cols-12 items-start gap-4 md:mt-36 md:gap-6">
        <div data-collage data-speed="0.05" className="relative col-span-7 aspect-[4/5] overflow-hidden rounded-3xl md:col-span-5">
          <PhotoImg photo={photos.trekker} width={960} />
        </div>
        <div data-collage data-speed="0.25" className="relative col-span-5 mt-24 aspect-[3/4] overflow-hidden rounded-3xl md:col-span-3 md:mt-40">
          <PhotoImg photo={photos.harishchandragad} width={960} />
        </div>
        <div data-collage data-speed="0.12" className="relative col-span-12 aspect-[16/10] overflow-hidden rounded-3xl md:col-span-4 md:mt-12">
          <PhotoImg photo={photos.hills} width={960} />
        </div>
      </div>

      <div data-stats className="relative mx-auto mt-24 max-w-7xl md:mt-36">
        <div data-stats-line className="h-px origin-left bg-sand/20" />
        <dl className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              data-stat
              className={`border-sand/15 py-10 md:px-8 md:py-12 ${i % 2 === 1 ? "border-l pl-6" : ""} ${
                i > 0 ? "md:border-l md:pl-8" : ""
              } ${i < 2 ? "border-b md:border-b-0" : "pt-10"}`}
            >
              <dd className="font-display text-5xl font-semibold text-bone md:text-7xl">
                <span data-count={s.value}>0</span>
                <span className="text-ember">{s.suffix}</span>
              </dd>
              <dt className="mt-3 text-xs font-semibold uppercase tracking-[0.25em] text-sand/60">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
