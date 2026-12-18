"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { getDestination, stats } from "@/lib/data";
import { photos, type Photo } from "@/lib/photos";
import { PhotoImg } from "./PhotoImg";

type Slide = { photo: Photo; name: string; marathi?: string };

const place = (slug: string): Slide => {
  const d = getDestination(slug)!;
  return { photo: d.photo, name: d.name, marathi: d.marathi };
};

// Two strips of photos that drift in opposite directions, like the reviews
const strips: Slide[][] = [
  [
    { photo: photos.trekker, name: "On the trail" },
    place("kalsubai"),
    place("harishchandragad"),
    { photo: photos.monsoon, name: "Monsoon stream, Rajmachi" },
    place("lohagad"),
    { photo: photos.valley, name: "Across the lake" },
    place("raigad"),
  ],
  [
    { photo: photos.hills, name: "Sahyadri hills" },
    place("sinhagad"),
    { photo: photos.cliffs, name: "From Kokankada" },
    place("ratangad"),
    place("torna"),
    place("andharban"),
    place("devkund"),
    place("rajmachi"),
  ],
];

// Mixed widths so the strips don't look like a grid
const SIZES = [
  ["h-64 w-[72vw] md:h-[26rem] md:w-[520px]", "h-64 w-[52vw] md:h-[26rem] md:w-[340px]", "h-64 w-[64vw] md:h-[26rem] md:w-[440px]"],
  ["h-44 w-[48vw] md:h-72 md:w-[300px]", "h-44 w-[62vw] md:h-72 md:w-[420px]", "h-44 w-[54vw] md:h-72 md:w-[360px]"],
];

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

      // Photo strips loop forever: each holds its photos twice, so shifting by 50% is seamless.
      // They speed up with scroll and slow to a stop under the mouse.
      const rows = gsap.utils.toArray<HTMLElement>("[data-strip]").map((row, i) =>
        gsap.fromTo(
          row,
          { xPercent: i % 2 ? -50 : 0 },
          { xPercent: i % 2 ? 0 : -50, ease: "none", duration: i % 2 ? 70 : 60, repeat: -1 },
        ),
      );
      let hovered = false;
      const speed = { v: 1 };
      const apply = () => rows.forEach((r) => r.timeScale(hovered ? 0 : speed.v));
      ScrollTrigger.create({
        trigger: "[data-strips]",
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          speed.v = Math.min(5, 1 + Math.abs(self.getVelocity()) / 300);
          gsap.to(speed, { v: 1, duration: 1.2, ease: "power2.out", overwrite: true, onUpdate: apply });
          apply();
        },
      });
      const strip = root.current!.querySelector<HTMLElement>("[data-strips]")!;
      const ease = (to: number) => rows.forEach((r) => gsap.to(r, { timeScale: to, duration: 0.6, ease: "power2.out" }));
      strip.addEventListener("pointerenter", (e) => {
        if (e.pointerType !== "mouse") return;
        hovered = true;
        ease(0);
      });
      strip.addEventListener("pointerleave", () => {
        hovered = false;
        ease(1);
      });

      gsap.from("[data-strip-row]", {
        xPercent: (i) => (i % 2 ? -12 : 12),
        opacity: 0,
        duration: 1.4,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: "[data-strips]", start: "top 85%" },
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

      {/* Full-bleed photo strips */}
      <div data-strips className="relative -mx-5 mt-24 space-y-4 overflow-hidden md:-mx-8 md:mt-36 md:space-y-6" aria-label="Photos from our treks">
        {strips.map((row, r) => (
          <div key={r} data-strip-row className="flex">
            <div data-strip className="flex shrink-0 gap-4 pr-4 md:gap-6 md:pr-6">
              {[...row, ...row].map((s, i) => (
                <figure
                  key={i}
                  aria-hidden={i >= row.length}
                  className={`group relative shrink-0 overflow-hidden rounded-3xl ${SIZES[r][(i % row.length) % SIZES[r].length]}`}
                >
                  <PhotoImg
                    photo={s.photo}
                    width={960}
                    sizes="(min-width: 768px) 520px, 72vw"
                    className="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                  <figcaption className="absolute inset-x-4 bottom-4 flex flex-col-reverse items-start gap-1 md:inset-x-5 md:bottom-5 md:flex-row md:items-end md:justify-between md:gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bone md:text-xs">{s.name}</span>
                    {s.marathi && <span className="font-marathi text-xl leading-none text-sun md:text-2xl">{s.marathi}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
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
