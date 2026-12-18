"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion, roomyMasks } from "@/lib/gsap";
import { steps } from "@/lib/data";

const META: { when: string; icon: keyof typeof ICONS }[] = [
  { when: "Before the weekend", icon: "map" },
  { when: "Day one, early", icon: "chai" },
  { when: "On the trail", icon: "boot" },
  { when: "At the top", icon: "peak" },
];

// Line icons on a 48 × 48 grid, drawn in when their card arrives
const ICONS = {
  map: ["M6 12 L18 8 L30 12 L42 8 V36 L30 40 L18 36 L6 40 Z", "M18 8 V36", "M30 12 V40", "M11 30 C15 24 22 28 25 22 S34 18 37 15"],
  chai: ["M13 15 H35", "M14 15 L17 41 H31 L34 15", "M15.5 24 H32.5", "M20 10 C18 8 22 6 20 3", "M28 10 C26 8 30 6 28 3"],
  boot: ["M15 5 H27 L28 27 C34 28 41 30 41 36 V41 H8 V34 L15 28 Z", "M8 36 H41", "M16 12 H26", "M16 18 H26"],
  peak: ["M4 42 L20 16 L27 25 L32 19 L44 42 Z", "M20 16 V4 L31 7.5 L20 11", "M14 32 L20 26 L25 31"],
};

type Pt = { x: number; y: number };

export default function Trail() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const route = root.current!.querySelector<HTMLElement>("[data-route]")!;
      const line = route.querySelector<SVGPathElement>("[data-route-line]")!;
      const base = route.querySelector<SVGPathElement>("[data-route-base]")!;
      const measure = route.querySelector<SVGPathElement>("[data-route-measure]")!;
      const svg = route.querySelector<SVGSVGElement>("svg")!;
      const trekker = route.querySelector<HTMLElement>("[data-trekker]")!;
      const pins = gsap.utils.toArray<HTMLElement>("[data-pin]", route);
      const reduce = prefersReducedMotion();

      // The trail is drawn through the real positions of the pins, so it fits any screen size.
      // Returns how far along the trail (0–1) each pin sits.
      const build = () => {
        const box = route.getBoundingClientRect();
        const pts: Pt[] = pins.map((p) => {
          const r = p.getBoundingClientRect();
          return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
        });
        const wide = window.matchMedia("(min-width: 768px)").matches;
        // Wind inside the channel between the two card columns (or the gutter on phones)
        const swing = wide ? 80 : 14;

        let d = `M${pts[0].x},${pts[0].y}`;
        const lengths = [0];
        for (let k = 0; k < pts.length - 1; k++) {
          const p = pts[k];
          const q = pts[k + 1];
          // Alternate sides so the trail zigzags like a switchback path
          const dir = k === 0 || k === pts.length - 2 ? -1 : k % 2 === 1 ? 1 : -1;
          const a = (k === 0 ? 0.35 : 1) * swing * dir;
          const dy = q.y - p.y;
          const seg = `C${p.x + a},${p.y + dy * 0.4} ${q.x + a},${q.y - dy * 0.4} ${q.x},${q.y}`;
          measure.setAttribute("d", `M${p.x},${p.y} ${seg}`);
          lengths.push(lengths[k] + measure.getTotalLength());
          d += ` ${seg}`;
        }
        svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
        line.setAttribute("d", d);
        base.setAttribute("d", d);
        const total = lengths[lengths.length - 1] || 1;
        return lengths.map((l) => l / total);
      };

      const split = roomyMasks(SplitText.create("[data-trail-title]", { type: "lines", mask: "lines" }));

      if (reduce) {
        build();
        gsap.set(pins, { "--on": 1 });
        gsap.set(trekker, { autoAlpha: 0 });
        return;
      }

      gsap.from(split.lines, {
        yPercent: 135,
        duration: 1.1,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
      gsap.from("[data-trail-sub]", {
        y: 24,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 60%" },
      });

      // Cards come in from their own side, icons draw themselves
      gsap.utils.toArray<HTMLElement>("[data-step-card]").forEach((card) => {
        const fromRight = card.dataset.side === "right" && window.innerWidth >= 768;
        gsap
          .timeline({ scrollTrigger: { trigger: card, start: "top 82%" } })
          .from(card, { x: fromRight ? 80 : -80, opacity: 0, duration: 1, ease: "power3.out" })
          .from(card.querySelectorAll("[data-icon] path"), { drawSVG: "0%", duration: 0.9, stagger: 0.1, ease: "power2.inOut" }, 0.25);
      });
      gsap.utils.toArray<HTMLElement>("[data-ghost]").forEach((g) => {
        gsap.fromTo(
          g,
          { y: 50, opacity: 0 },
          {
            y: -50,
            opacity: 1,
            ease: "none",
            scrollTrigger: { trigger: g, start: "top bottom", end: "bottom 40%", scrub: true },
          },
        );
      });

      // The trail and the trekker. Rebuilt when the width changes.
      let ctx: gsap.Context | undefined;
      const setup = () => {
        ctx?.revert();
        ctx = gsap.context(() => {
          const at = build();
          gsap.set(pins, { "--on": 0 });
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: route, start: "top 62%", end: "bottom 62%", scrub: 0.8 },
          });
          gsap.set(trekker, { motionPath: { path: line, align: line, alignOrigin: [0.5, 0.5], end: 0 } });
          tl.fromTo(line, { drawSVG: "0%" }, { drawSVG: "100%", duration: 1 }, 0).to(
            trekker,
            { motionPath: { path: line, align: line, alignOrigin: [0.5, 0.5] }, duration: 1 },
            0,
          );
          pins.forEach((pin, i) => tl.to(pin, { "--on": 1, duration: 0.02 }, Math.max(0, at[i] - 0.01)));
        }, root);
      };
      setup();

      let width = route.offsetWidth;
      let timer: ReturnType<typeof setTimeout>;
      const ro = new ResizeObserver(() => {
        if (route.offsetWidth === width) return;
        width = route.offsetWidth;
        clearTimeout(timer);
        timer = setTimeout(setup, 150);
      });
      ro.observe(route);

      return () => {
        ro.disconnect();
        clearTimeout(timer);
        ctx?.revert();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="trail" className="relative overflow-hidden bg-forest pb-28 pt-28 text-bone md:pb-40 md:pt-36">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_50%_100%,rgba(255,106,19,0.22),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-ember">
              <span className="h-px w-8 bg-current" />
              How it works
            </p>
            <h2 data-trail-title className="mt-5 font-display text-5xl font-semibold uppercase leading-[0.92] md:text-7xl">
              From your doorstep to the <span className="font-brush normal-case text-ember">summit</span>
            </h2>
          </div>
          <p data-trail-sub className="max-w-sm text-base leading-relaxed text-sand/65 md:col-span-4 md:justify-self-end">
            Four steps, one weekend. You bring your shoes and your appetite; we sort the transport, the food and the
            first-aid.
          </p>
        </div>
      </div>

      <div data-route className="relative mx-auto mt-20 max-w-6xl px-5 md:mt-28 md:px-8">
        <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <path data-route-measure fill="none" stroke="none" />
          <path
            data-route-base
            fill="none"
            stroke="#f6efe6"
            strokeOpacity="0.18"
            strokeWidth="2"
            strokeDasharray="2 10"
            strokeLinecap="round"
          />
          <path data-route-line fill="none" stroke="#ff6a13" strokeWidth="3" strokeLinecap="round" />
        </svg>

        {/* Start */}
        <div className="relative flex items-center gap-4 md:flex-col md:gap-3">
          <Pin start />
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-sand/60">Your city</p>
        </div>

        <ol className="mt-16 space-y-16 md:mt-10 md:space-y-6">
          {steps.map((s, i) => {
            const right = i % 2 === 1;
            const meta = META[i];
            return (
              <li key={s.title} className="relative grid pl-14 md:grid-cols-2 md:gap-40 md:pl-0">
                <div className="absolute left-0 top-9 md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
                  <Pin />
                </div>

                <article
                  data-step-card
                  data-side={right ? "right" : "left"}
                  className={`relative rounded-[28px] border border-sand/10 bg-moss/80 p-7 backdrop-blur-sm md:row-start-1 md:p-9 ${
                    right ? "md:col-start-2" : "md:col-start-1"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-ember">{meta.when}</p>
                      <p className="mt-2 font-brush text-5xl leading-none text-sun">0{i + 1}</p>
                    </div>
                    <svg data-icon viewBox="0 0 48 48" className="size-12 shrink-0 text-sand/80 md:size-14" aria-hidden>
                      {ICONS[meta.icon].map((d) => (
                        <path
                          key={d}
                          d={d}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      ))}
                    </svg>
                  </div>
                  <h3 className="mt-5 font-display text-3xl font-semibold uppercase md:text-4xl">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-sand/70 md:text-base">{s.body}</p>
                </article>

                {/* Big outlined step number in the empty half */}
                <div
                  aria-hidden
                  className={`hidden items-center md:row-start-1 md:flex ${
                    right ? "md:col-start-1 md:justify-end" : "md:col-start-2 md:justify-start"
                  }`}
                >
                  <span
                    data-ghost
                    className="font-display text-[11rem] font-semibold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(246,239,230,0.14)]"
                  >
                    0{i + 1}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Finish */}
        <div className="relative mt-16 flex flex-col items-start gap-5 md:mt-12 md:items-center md:text-center">
          <div className="flex items-center gap-4 md:flex-col md:gap-3">
            <Pin end />
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-sand/60">Summit</p>
          </div>
          <p className="max-w-md pl-14 font-brush text-4xl text-bone md:pl-0 md:text-5xl">See you at the top.</p>
          <Link
            href="/trips"
            className="ml-14 inline-flex items-center gap-2 rounded-full bg-ember px-6 py-3 text-sm font-semibold text-bone transition hover:bg-sun hover:text-ink md:ml-0"
          >
            Find your first trek →
          </Link>
        </div>

        {/* Trekker, moved along the trail by the scroll */}
        <div data-trekker className="pointer-events-none absolute left-0 top-0 z-20">
          <span className="absolute -inset-3 animate-ping rounded-full bg-sun/30" />
          <span className="relative block size-5 rounded-full border-[3px] border-forest bg-sun shadow-[0_0_24px_6px_rgba(255,178,30,0.55)]" />
        </div>
      </div>
    </section>
  );
}

/** A point on the trail. It lights up once the trekker has passed it. */
function Pin({ start, end }: { start?: boolean; end?: boolean }) {
  return (
    <span data-pin className="relative z-10 grid size-10 shrink-0 place-items-center [--on:0]">
      <span
        className="absolute inset-0 rounded-full border-2"
        style={{
          borderColor: "color-mix(in srgb, #ff6a13 calc(var(--on) * 100%), rgba(246,239,230,0.25))",
          background: "color-mix(in srgb, #ff6a13 calc(var(--on) * 100%), #0c0a09)",
          boxShadow: "0 0 0 calc(var(--on) * 10px) rgba(255,106,19,0.18)",
        }}
      />
      {end ? (
        <svg viewBox="0 0 20 20" className="relative size-4" aria-hidden>
          <path d="M5 18 V3 L15 6.5 L5 10" fill="none" stroke="#fffaf3" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      ) : start ? (
        <span className="relative size-2.5 rounded-full bg-bone" />
      ) : (
        <span className="relative size-2 rounded-full bg-bone" />
      )}
    </span>
  );
}
