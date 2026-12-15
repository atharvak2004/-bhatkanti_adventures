"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { seasons } from "@/lib/data";
import { PhotoImg } from "./PhotoImg";

const OPEN = 5; // flex-grow of the open panel; closed panels are 1

export default function Seasons() {
  const root = useRef<HTMLElement>(null);
  const st = useRef<ScrollTrigger | null>(null);

  // Clicking a closed strip scrolls to the point where that season opens
  const openSeason = (i: number) => {
    const t = st.current;
    if (!t) return;
    const at = [0, 0.5, 1][i] ?? 0;
    window.scrollTo({ top: t.start + (t.end - t.start) * at, behavior: "smooth" });
  };

  useGSAP(
    () => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-season]");
      const tabs = panels.map((p) => p.querySelector("[data-season-tab]"));
      const bodies = panels.map((p) => p.querySelector("[data-season-body]"));
      const photos = panels.map((p) => p.querySelector("[data-season-photo]"));
      const indexEl = root.current!.querySelector<HTMLElement>("[data-season-index]")!;
      const nameEl = root.current!.querySelector<HTMLElement>("[data-season-current]")!;
      const reduce = prefersReducedMotion();

      const mm = gsap.matchMedia();

      // Desktop: pinned row of panels; scrolling opens each season in turn
      mm.add("(min-width: 768px)", () => {
        if (reduce) return;
        gsap.set(panels, { flexGrow: 1 });
        gsap.set(panels[0], { flexGrow: OPEN });
        gsap.set(tabs, { autoAlpha: 1 });
        gsap.set(tabs[0], { autoAlpha: 0 });
        gsap.set(bodies, { autoAlpha: 0, y: 40 });
        gsap.set(bodies[0], { autoAlpha: 1, y: 0 });

        let shown = 0;
        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=200%",
            pin: true,
            scrub: 0.8,
            onUpdate: (self) => {
              // switch the label halfway through each transition
              const i = self.progress < 0.25 ? 0 : self.progress < 0.7 ? 1 : 2;
              if (i === shown) return;
              shown = i;
              indexEl.textContent = `0${i + 1}`;
              nameEl.textContent = seasons[i].name;
            },
          },
        });
        st.current = tl.scrollTrigger ?? null;

        for (let i = 1; i < panels.length; i++) {
          const at = i === 1 ? 0.15 : 1.25;
          tl.to(panels[i - 1], { flexGrow: 1, duration: 0.8 }, at)
            .to(panels[i], { flexGrow: OPEN, duration: 0.8 }, at)
            .to(bodies[i - 1], { autoAlpha: 0, y: -30, duration: 0.3 }, at)
            .to(tabs[i - 1], { autoAlpha: 1, duration: 0.3 }, at + 0.5)
            .to(tabs[i], { autoAlpha: 0, duration: 0.2 }, at)
            .to(bodies[i], { autoAlpha: 1, y: 0, duration: 0.4 }, at + 0.45);
        }
        tl.to({}, { duration: 0.3 }); // short hold on the last season

        // Each photo zooms out slowly across the whole section
        photos.forEach((ph) => tl.fromTo(ph, { scale: 1.2 }, { scale: 1, duration: tl.duration(), ease: "none" }, 0));

        return () => {
          st.current = null;
        };
      });

      // Phones (or reduced motion): stacked cards that rise in
      mm.add("(max-width: 767px)", () => {
        if (reduce) return;
        panels.forEach((p) =>
          gsap.from(p, {
            y: 80,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: p, start: "top 88%" },
          }),
        );
      });

      if (reduce) return;

      gsap.from("[data-seasons-head] > *", {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });

      // Small living details on each icon
      gsap.fromTo(
        "[data-rain]",
        { y: -30, opacity: 0 },
        { y: 40, opacity: 1, duration: 0.9, ease: "none", stagger: { each: 0.15, repeat: -1 } },
      );
      gsap.to("[data-rays]", { rotate: 360, transformOrigin: "50% 50%", duration: 40, repeat: -1, ease: "none" });
      gsap.utils.toArray<SVGElement>("[data-firefly]").forEach((f) => {
        gsap.to(f, {
          x: () => gsap.utils.random(-30, 30),
          y: () => gsap.utils.random(-30, 30),
          opacity: () => gsap.utils.random(0.2, 1),
          duration: () => gsap.utils.random(1.5, 3),
          repeat: -1,
          repeatRefresh: true,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="seasons" className="relative bg-forest text-bone">
      <div className="mx-auto flex max-w-[1600px] flex-col px-4 pb-6 pt-24 md:h-svh md:px-8 md:pt-28">
        <div data-seasons-head className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-ember">
              <span className="h-px w-8 bg-current" />
              Seasons of the Sahyadri
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold uppercase leading-none md:text-6xl">
              When to <span className="font-brush normal-case text-ember">wander</span>
            </h2>
          </div>
          <p className="hidden items-baseline gap-3 font-display uppercase md:flex">
            <span data-season-index className="text-5xl font-semibold text-bone">
              01
            </span>
            <span className="text-sand/40">/ 0{seasons.length}</span>
            <span data-season-current className="ml-2 text-sm tracking-[0.3em] text-ember">
              {seasons[0].name}
            </span>
          </p>
        </div>

        <div className="mt-6 flex min-h-0 flex-1 flex-col gap-4 md:mt-8 md:flex-row md:gap-3">
          {seasons.map((s, i) => (
            <article
              key={s.key}
              data-season
              onClick={() => openSeason(i)}
              className="group relative min-h-[78svh] overflow-hidden rounded-[28px] md:min-h-0 md:flex-1 md:cursor-pointer"
            >
              <div data-season-photo className="absolute inset-0">
                <PhotoImg photo={s.photo} width={1280} />
              </div>
              {/* Season tint + legibility gradient */}
              <div className="absolute inset-0 opacity-55 mix-blend-multiply" style={{ background: s.bg }} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />

              {/* Closed strip: vertical name (desktop only) */}
              <div
                data-season-tab
                className="invisible absolute inset-0 hidden flex-col items-center justify-between py-7 md:flex"
              >
                <span className="font-marathi text-lg text-ember [writing-mode:vertical-rl]">{s.marathi}</span>
                <span className="rotate-180 font-brush text-4xl text-bone [writing-mode:vertical-rl] lg:text-5xl">
                  {s.name}
                </span>
                <span className="font-display text-sm tracking-[0.2em] text-sand/70">0{i + 1}</span>
              </div>

              {/* Open panel content */}
              <div data-season-body className="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
                <div className="absolute right-6 top-6 size-20 opacity-90 md:right-10 md:top-10 md:size-28">
                  <SeasonIcon kind={s.key} />
                </div>
                <p className="font-marathi text-2xl text-ember md:text-3xl">{s.marathi}</p>
                <h3 className="mt-1 font-display text-5xl font-semibold uppercase leading-none md:text-7xl lg:text-8xl">
                  {s.name}
                </h3>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.35em] text-sand/70">{s.months}</p>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-sand/90 md:text-xl">{s.body}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.treks.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-sand/30 bg-ink/30 px-4 py-2 text-sm text-sand/90 backdrop-blur"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SeasonIcon({ kind }: { kind: string }) {
  if (kind === "monsoon") {
    return (
      <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
        <path
          d="M50 110 a30 30 0 0 1 10-58 a42 42 0 0 1 78 6 a28 28 0 0 1 12 52 Z"
          fill="#f6efe6"
          opacity="0.9"
        />
        {[60, 80, 100, 120, 140].map((x, i) => (
          <line
            key={x}
            data-rain
            x1={x}
            y1={128 + (i % 2) * 8}
            x2={x - 8}
            y2={150 + (i % 2) * 8}
            stroke="#9fd3c0"
            strokeWidth="4"
            strokeLinecap="round"
          />
        ))}
      </svg>
    );
  }
  if (kind === "winter") {
    return (
      <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
        <g data-rays>
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x="97" y="14" width="6" height="26" rx="3" fill="#ffb21e" transform={`rotate(${i * 30} 100 100)`} />
          ))}
        </g>
        <circle cx="100" cy="100" r="42" fill="#ffb21e" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      <path d="M120 40 a60 60 0 1 0 40 100 a48 48 0 1 1 -40 -100 Z" fill="#f6efe6" />
      {[
        [40, 60],
        [70, 150],
        [150, 60],
        [170, 120],
        [30, 120],
        [110, 175],
      ].map(([x, y], i) => (
        <circle key={i} data-firefly cx={x} cy={y} r="4" fill="#e9f58a" style={{ filter: "drop-shadow(0 0 6px #e9f58a)" }} />
      ))}
    </svg>
  );
}
