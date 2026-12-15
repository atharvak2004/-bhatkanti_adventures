"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion, roomyMasks } from "@/lib/gsap";
import { steps } from "@/lib/data";

// Elevation profile in a 1440 × 400 box: city road, base village, the climb, the summit.
const W = 1440;
const H = 400;
const PROFILE: [number, number][] = [
  [0, 372], [120, 362], [240, 354], [360, 334], [420, 306], [480, 300], [540, 272], [600, 282],
  [660, 242], [720, 216], [780, 226], [860, 176], [920, 160], [980, 172], [1040, 122], [1100, 136],
  [1160, 92], [1220, 72], [1300, 40], [1340, 56], [1400, 96], [1440, 112],
];
const LINE = `M${PROFILE.map(([x, y]) => `${x},${y}`).join(" L")}`;
const AREA = `${LINE} L${W},${H} L0,${H} Z`;

// One checkpoint per step
const CHECKPOINTS = [
  { x: 120, label: "Your city" },
  { x: 420, label: "Base village" },
  { x: 860, label: "On the trail" },
  { x: 1300, label: "Summit" },
];
const START_X = 120;
const END_X = 1300;

// Altimeter: Pune (≈560 m) at the start, Kalsubai summit (1,646 m) at the top
const ALT_LOW = 560;
const ALT_HIGH = 1646;

const yAt = (x: number) => {
  for (let i = 1; i < PROFILE.length; i++) {
    const [x1, y1] = PROFILE[i];
    if (x1 >= x) {
      const [x0, y0] = PROFILE[i - 1];
      return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0 || 1);
    }
  }
  return PROFILE[PROFILE.length - 1][1];
};
const Y_START = yAt(START_X);
const Y_END = yAt(END_X);
const altitudeAt = (y: number) => Math.round(ALT_LOW + ((Y_START - y) / (Y_START - Y_END)) * (ALT_HIGH - ALT_LOW));

export default function Trail() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-step-panel]");
      const dots = gsap.utils.toArray<HTMLElement>("[data-checkpoint]");
      const hiker = root.current!.querySelector<HTMLElement>("[data-hiker]")!;
      const clip = root.current!.querySelector<SVGRectElement>("[data-trail-clip]")!;
      const altEl = root.current!.querySelector<HTMLElement>("[data-alt]")!;
      const countEl = root.current!.querySelector<HTMLElement>("[data-step-count]")!;

      const place = (x: number) => {
        const y = yAt(x);
        clip.setAttribute("width", String(x));
        gsap.set(hiker, { left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });
        altEl.textContent = altitudeAt(y).toLocaleString("en-IN");
      };

      if (prefersReducedMotion()) {
        // No pinning: show every step and the finished trail
        gsap.set(panels, { position: "relative", opacity: 1 });
        gsap.set(dots, { "--on": 1 });
        place(END_X);
        return;
      }

      const split = roomyMasks(SplitText.create("[data-trail-title]", { type: "lines", mask: "lines" }));
      gsap.from(split.lines, {
        yPercent: 135,
        duration: 1.1,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });

      gsap.set(panels, { autoAlpha: 0, yPercent: 30 });
      gsap.set(panels[0], { autoAlpha: 1, yPercent: 0 });
      gsap.set(dots[0], { "--on": 1 });
      place(START_X);

      // Walking legs, only while scrolling
      const walk = gsap
        .timeline({ repeat: -1, paused: true })
        .to("[data-leg-a]", { rotate: 24, transformOrigin: "50% 0%", duration: 0.16, yoyo: true, repeat: 1, ease: "sine.inOut" })
        .to("[data-leg-b]", { rotate: -24, transformOrigin: "50% 0%", duration: 0.16, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0);
      let idle: ReturnType<typeof setTimeout>;

      // One scrubbed timeline drives everything, so every scroll position maps to exactly one state
      const progress = { x: START_X };
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=260%",
          pin: true,
          scrub: 0.6,
          onUpdate: () => {
            walk.play();
            clearTimeout(idle);
            idle = setTimeout(() => walk.pause(0), 150);
          },
        },
        onUpdate: () => {
          // The counter follows whichever step is currently showing
          let i = 0;
          panels.forEach((p, j) => {
            if (Number(gsap.getProperty(p, "opacity")) > 0.5) i = j;
          });
          countEl.textContent = String(i + 1).padStart(2, "0");
        },
      });

      tl.to(progress, { x: END_X, duration: 1, onUpdate: () => place(progress.x) }, 0);
      CHECKPOINTS.forEach((c, i) => {
        if (i === 0) return;
        // reached as the trekker arrives (the summit step shows just before the top so it can be read)
        const at = Math.min(0.92, (c.x - START_X) / (END_X - START_X));
        tl.to(panels[i - 1], { autoAlpha: 0, yPercent: -30, duration: 0.04, ease: "power2.in" }, at - 0.045)
          .fromTo(panels[i], { autoAlpha: 0, yPercent: 30 }, { autoAlpha: 1, yPercent: 0, duration: 0.05, ease: "power2.out" }, at)
          .to(dots[i], { "--on": 1, duration: 0.03 }, at - 0.01);
      });

      return () => clearTimeout(idle);
    },
    { scope: root },
  );

  return (
    <section ref={root} id="trail" className="relative h-svh overflow-hidden bg-forest">
      {/* Warm glow rising from the ridge */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(ellipse_at_70%_100%,rgba(255,106,19,0.28),transparent_65%)]" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col px-5 pt-24 md:px-8 md:pt-28">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-ember">
              <span className="h-px w-8 bg-current" />
              How it works
            </p>
            <h2
              data-trail-title
              className="mt-4 max-w-2xl font-display text-4xl font-semibold uppercase leading-[0.95] text-bone md:text-6xl"
            >
              From your doorstep to the <span className="font-brush normal-case text-ember">summit</span>
            </h2>
          </div>

          <div className="text-right">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-sand/50">Elevation</p>
            <p className="font-display text-5xl font-semibold leading-none text-bone tabular-nums md:text-7xl">
              <span data-alt>{ALT_LOW}</span>
              <span className="ml-1 text-2xl text-ember md:text-3xl">m</span>
            </p>
            <p className="mt-1 text-xs text-sand/50">Pune to Kalsubai summit</p>
          </div>
        </div>

        {/* Active step */}
        <div className="mt-8 flex items-start gap-5 md:mt-12">
          <p className="font-display text-sm tracking-[0.2em] text-sand/50 md:pt-3">
            <span data-step-count className="text-bone">
              01
            </span>{" "}
            / 0{steps.length}
          </p>
          <div className="relative min-h-44 max-w-xl flex-1 md:min-h-52">
            {steps.map((s, i) => (
              <div key={s.title} data-step-panel className="absolute inset-x-0 top-0">
                <p className="font-brush text-5xl text-ember md:text-6xl">0{i + 1}</p>
                <h3 className="mt-1 font-display text-3xl font-semibold uppercase text-bone md:text-5xl">{s.title}</h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-sand/75 md:text-lg">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Elevation profile; stretched to the full width, so the markers are positioned in HTML */}
      <div className="absolute inset-x-0 bottom-0 h-[24vh] md:h-[40vh]">
        <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden>
          <defs>
            <linearGradient id="trail-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ff6a13" stopOpacity="0.32" />
              <stop offset="1" stopColor="#ff6a13" stopOpacity="0" />
            </linearGradient>
            <clipPath id="trail-done">
              <rect data-trail-clip x="0" y="0" width={START_X} height={H} />
            </clipPath>
          </defs>
          <path d={AREA} fill="#1c1410" />
          <path d={AREA} fill="url(#trail-area)" clipPath="url(#trail-done)" />
          <path
            d={LINE}
            fill="none"
            stroke="#f6efe6"
            strokeOpacity="0.25"
            strokeWidth="2"
            strokeDasharray="3 9"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={LINE}
            fill="none"
            stroke="#ff6a13"
            strokeWidth="4"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            clipPath="url(#trail-done)"
          />
        </svg>

        {CHECKPOINTS.map((c, i) => (
          <div
            key={c.label}
            data-checkpoint
            className="absolute -translate-x-1/2 -translate-y-1/2 [--on:0]"
            style={{ left: `${(c.x / W) * 100}%`, top: `${(yAt(c.x) / H) * 100}%` }}
          >
            <span
              className="block size-4 rounded-full border-2 border-bone"
              style={{
                background: "color-mix(in srgb, #ff6a13 calc(var(--on) * 100%), #0c0a09)",
                boxShadow: "0 0 0 calc(var(--on) * 8px) rgba(255,106,19,0.25)",
              }}
            />
            <span
              className="absolute bottom-full left-1/2 mb-3 hidden -translate-x-1/2 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.2em] md:block"
              style={{ color: "color-mix(in srgb, #fffaf3 calc(var(--on) * 100%), #6b5f55)" }}
            >
              0{i + 1} · {c.label}
            </span>
          </div>
        ))}

        {/* Trekker, feet on the trail */}
        <div data-hiker className="absolute -translate-x-1/2 -translate-y-full" style={{ left: "8.3%", top: "90%" }}>
          <svg viewBox="-12 -30 24 32" className="h-10 w-8 overflow-visible drop-shadow-[0_0_10px_rgba(255,178,30,0.6)] md:h-12 md:w-10" aria-hidden>
            <g fill="none" stroke="#ffb21e" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <line data-leg-a x1="0" y1="-11" x2="-3.5" y2="0" />
              <line data-leg-b x1="0" y1="-11" x2="3.5" y2="0" />
              <line x1="0" y1="-11" x2="0" y2="-21" />
              <line x1="0" y1="-18" x2="5.5" y2="-13" />
              <line x1="7" y1="-23" x2="7" y2="0" strokeWidth="1.6" />
            </g>
            <rect x="-7" y="-21.5" width="5.5" height="9.5" rx="1.6" fill="#ff6a13" />
            <circle cx="0" cy="-25" r="3.6" fill="#ffb21e" />
          </svg>
        </div>
      </div>
    </section>
  );
}
