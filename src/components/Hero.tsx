"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, prefersReducedMotion, roomyMasks } from "@/lib/gsap";
import { sahyadriRidge } from "@/lib/ridge";
import { Fort } from "./Fort";
import { Loader, LOADER_STATUS } from "./Loader";

const W = 1440;
const H = 900;

const layers = [
  { id: "far1", seed: 3, base: 640, variance: 190, top: "#a2441a", bottom: "#f4952f", speed: -6 },
  { id: "far2", seed: 7, base: 690, variance: 170, top: "#5c2410", bottom: "#c55a1f", speed: -12 },
  { id: "mid", seed: 19, base: 750, variance: 160, top: "#2a140a", bottom: "#6e3114", speed: -22, fortRange: [820, 1100] as [number, number] },
  { id: "near", seed: 29, base: 830, variance: 120, top: "#140b07", bottom: "#2c170c", speed: -34 },
].map((l) => {
  const ridge = sahyadriRidge({ seed: l.seed, width: W, height: H, base: l.base, variance: l.variance });
  return { ...l, ridge, fort: "fortRange" in l && l.fortRange ? summit(ridge.yAt, l.fortRange) : undefined };
});

/** Centre and height of the highest flat top between two x positions, so the fort sits on the summit. */
function summit(yAt: (x: number) => number, [from, to]: [number, number]) {
  let top = Infinity;
  for (let x = from; x <= to; x += 2) top = Math.min(top, yAt(x));
  // Find the plateau (all points within 6 units of the highest) and take its middle.
  let start = -1;
  let best = { a: from, b: from };
  for (let x = from; x <= to + 2; x += 2) {
    const onTop = x <= to && yAt(x) <= top + 6;
    if (onTop && start < 0) start = x;
    if (!onTop && start >= 0) {
      if (x - start > best.b - best.a) best = { a: start, b: x - 2 };
      start = -1;
    }
  }
  const x = (best.a + best.b) / 2;
  return { x, y: Math.max(...[best.a, x, best.b].map(yAt)) };
}

const front = sahyadriRidge({ seed: 31, width: W, height: H, base: 900, variance: 90 });

const stars = Array.from({ length: 36 }, (_, i) => ({
  x: (i * 397) % 100,
  y: (i * 211) % 38,
  s: (i % 3) + 1,
}));

// The curtain intro plays once per visit, not on every return to the home page.
let introPlayed = false;

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      const loader = document.querySelector<HTMLElement>("[data-loader]");

      const hideLoader = () => loader && gsap.set(loader, { display: "none" });

      if (reduce) {
        hideLoader();
        return;
      }

      // ---------- Intro ----------
      // Marked as played only once the curtain is gone (React dev mode runs effects twice).
      const firstVisit = !introPlayed;
      if (!firstVisit) hideLoader();
      const split = roomyMasks(SplitText.create("[data-hero-title]", { type: "words,chars", mask: "words" }));
      const lockScroll = firstVisit && window.scrollY < 10;
      if (lockScroll) document.documentElement.style.overflow = "hidden";

      const counter = { v: 0 };
      const unlock = () => {
        introPlayed = true;
        document.documentElement.style.overflow = "";
        hideLoader();
      };
      const intro = gsap.timeline({
        defaults: { ease: "power4.out" },
        onComplete: () => ScrollTrigger.refresh(),
      });

      // The loader is rendered outside this component's scoped root, so look it up document-wide.
      const L = (sel: string) => document.querySelectorAll(sel);

      // Loader: the ridge draws itself while a dot walks it, the hills fill in, the sun rises
      // behind the fort and the flag goes up. Then the curtain sinks away with a ridge-shaped edge.
      const line = document.querySelector<SVGPathElement>("[data-loader-line]");
      const sub = SplitText.create(L("[data-loader-sub]"), { type: "words" });
      const statusEl = document.querySelector<HTMLElement>("[data-loader-status]");
      let statusIndex = 0;
      const setStatus = (i: number) => {
        if (!statusEl || i === statusIndex) return;
        statusIndex = i;
        gsap
          .timeline()
          .to(statusEl, { yPercent: -100, opacity: 0, duration: 0.18, ease: "power2.in" })
          .call(() => {
            statusEl.textContent = LOADER_STATUS[i];
          })
          .fromTo(statusEl, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.22, ease: "power2.out" });
      };

      if (line) {
        gsap.set(L("[data-loader-dot]"), { motionPath: { path: line, align: line, alignOrigin: [0.5, 0.5], end: 0 } });
      }

      intro
        .fromTo(L("[data-loader-line]"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.2, ease: "power2.inOut" }, 0)
        .to(
          L("[data-loader-dot]"),
          { motionPath: { path: line ?? "", align: line ?? undefined, alignOrigin: [0.5, 0.5] }, duration: 1.2, ease: "power2.inOut" },
          0,
        )
        .to(
          counter,
          {
            v: 100,
            duration: 1.9,
            ease: "power1.inOut",
            onUpdate: () => {
              const el = document.querySelector("[data-loader-count]");
              if (el) el.textContent = String(Math.round(counter.v));
              setStatus(Math.min(LOADER_STATUS.length - 1, Math.floor(counter.v / 30)));
            },
          },
          0,
        )
        .fromTo(L("[data-loader-bar]"), { scaleX: 0 }, { scaleX: 1, duration: 1.9, ease: "power1.inOut" }, 0)
        .fromTo(
          L("[data-loader-word]"),
          { clipPath: "inset(-20% 100% -20% 0%)" },
          { clipPath: "inset(-20% 0% -20% 0%)", duration: 1, ease: "power3.inOut" },
          0.25,
        )
        .from(sub.words, { opacity: 0, y: 10, duration: 0.6, stagger: 0.12, ease: "power2.out" }, 0.55)
        .fromTo(L("[data-loader-fill]"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, 1.0)
        .to(L("[data-loader-dot]"), { scale: 0, opacity: 0, duration: 0.3, transformOrigin: "50% 50%" }, 1.15)
        .fromTo(L("[data-loader-sun]"), { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, 1.05)
        .fromTo(L("[data-loader-glow]"), { opacity: 0 }, { opacity: 0.55, duration: 1 }, 1.2)
        .from(L("[data-loader-fort]"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.5, ease: "back.out(2.5)" }, 1.35)
        .to(L(".loader-flag"), { skewY: 12, duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut", transformOrigin: "0% 50%" }, 1.7)
        // Exit
        .to(L("[data-loader-content]"), { y: -40, opacity: 0, duration: 0.5, ease: "power3.in" }, 2.1)
        .to(L("[data-loader-foot]"), { opacity: 0, duration: 0.35 }, 2.1)
        .to(
          L("[data-loader]"),
          { y: () => window.innerHeight * 1.3, duration: 1.1, ease: "power4.inOut", onComplete: unlock },
          2.35,
        )
        .from("[data-layer-inner]", { yPercent: 18, duration: 1.6, stagger: 0.07 }, 2.55)
        .from("[data-sun]", { yPercent: 60, opacity: 0, duration: 1.8 }, "<")
        .from(split.chars, { yPercent: 135, duration: 0.9, stagger: 0.025 }, "<0.25")
        .from("[data-hero-fade]", { y: 24, opacity: 0, duration: 0.8, stagger: 0.1 }, "<0.3");

      // Returning to home: skip straight to the end state.
      if (!firstVisit) intro.progress(1);

      // ---------- Ambient ----------
      gsap.to("[data-bird]", {
        x: "+=60",
        y: "-=14",
        duration: 6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.4,
      });
      gsap.to("[data-wing]", {
        scaleY: 0.4,
        transformOrigin: "50% 50%",
        duration: 0.35,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.12,
      });
      gsap.to(".hero-flag", {
        skewY: 10,
        scaleX: 0.85,
        transformOrigin: "0% 50%",
        duration: 0.6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
      gsap.to("[data-star]", {
        opacity: 0.2,
        duration: () => gsap.utils.random(1, 2.5),
        yoyo: true,
        repeat: -1,
        stagger: { each: 0.1, from: "random" },
      });
      gsap.to("[data-mist]", {
        xPercent: -10,
        duration: 14,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 2,
      });

      // ---------- Scroll parallax (pinned) ----------
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=110%",
          scrub: 0.8,
          pin: true,
        },
      });

      layers.forEach((l) => tl.to(`[data-layer="${l.id}"]`, { yPercent: l.speed }, 0));
      tl.to("[data-front]", { yPercent: -50 }, 0)
        .to("[data-copy]", { yPercent: -45, opacity: 0, scale: 0.94 }, 0)
        .to("[data-sun-wrap]", { yPercent: 45, scale: 1.15 }, 0)
        .to("[data-stars]", { opacity: 0 }, 0)
        .fromTo("[data-sky]", { filter: "saturate(1) brightness(1)" }, { filter: "saturate(1.3) brightness(0.75)" }, 0)
        .to("[data-scroll-hint]", { opacity: 0, duration: 0.15 }, 0);

      return () => {
        document.documentElement.style.overflow = "";
      };
    },
    { scope: root },
  );

  return (
    <>
      {/* Intro curtain */}
      <Loader />

      <section ref={root} id="top" className="relative h-svh overflow-hidden" aria-label="Intro">
        <div
          data-sky
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #0a0706 0%, #26100a 22%, #6e230c 42%, #c9470f 60%, #ff7f1a 76%, #ffb52e 90%, #ffd56b 100%)",
          }}
        />

        <div data-stars className="absolute inset-0">
          {stars.map((s, i) => (
            <span
              key={i}
              data-star
              className="absolute rounded-full bg-bone"
              style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s }}
            />
          ))}
        </div>

        <div data-sun-wrap className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 md:top-[44%] lg:left-[57%] lg:top-[47%]">
          <div
            data-sun
            className="size-[20vmin] rounded-full"
            style={{
              background: "radial-gradient(circle, #fff4d6 0%, #ffd890 55%, #f6a95b 100%)",
              boxShadow: "0 0 120px 40px rgba(255, 196, 120, 0.45)",
            }}
          />
        </div>

        <svg className="absolute right-[12%] top-[18%] w-40 text-ink/70" viewBox="0 0 160 60" aria-hidden>
          {[
            [10, 30],
            [60, 12],
            [110, 38],
          ].map(([bx, by], i) => (
            <g key={i} data-bird transform={`translate(${bx} ${by})`}>
              <path
                data-wing
                d="M0 6 Q6 0 12 6 Q18 0 24 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          ))}
        </svg>

        {layers.slice(0, 2).map((l) => (
          <Layer key={l.id} layer={l} />
        ))}

        {/* Headline, lettered like the badge. Sits above the ridges so the peaks never cover it. */}
        <div data-copy className="absolute inset-x-0 top-[13%] z-10 px-6 text-center md:top-[10%]">
          <p data-hero-fade className="font-marathi text-lg text-ember drop-shadow md:text-2xl">
            स्वराज्याच्या वाटेवर, सह्याद्रीच्या कुशीत
          </p>
          <h1
            data-hero-title
            className="mt-3 -rotate-3 font-brush text-[13vw] uppercase leading-[0.95] text-bone drop-shadow-[0_8px_24px_rgba(0,0,0,0.35)] md:text-[8.2vw]"
          >
            Bhatkanti
            <br />
            <span className="text-[0.56em] text-ember">Adventures</span>
          </h1>
          <svg
            data-hero-fade
            viewBox="0 0 400 24"
            className="mx-auto -mt-1 w-[min(56vw,480px)] -rotate-3"
            aria-hidden
          >
            <path
              d="M6 16 C 90 6, 200 4, 394 9 M40 20 C 150 13, 260 12, 360 15"
              fill="none"
              stroke="#ff6a13"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>
          {/* The sun rises behind this line, so it gets a tight dark outline as well as a soft shadow */}
          <p
            data-hero-fade
            className="relative mt-5 text-base font-medium text-bone [text-shadow:0_0_2px_rgba(12,10,9,0.9),0_1px_3px_rgba(12,10,9,0.9),0_2px_18px_rgba(12,10,9,0.8)] md:text-lg"
          >
            <span className="font-marathi text-xl text-bone md:text-2xl">भटकंती</span>
            <span className="text-sand/80"> means </span>
            to wander, with no hurry to arrive.
          </p>
        </div>

        {layers.slice(2).map((l) => (
          <Layer key={l.id} layer={l} />
        ))}

        <div
          data-mist
          className="pointer-events-none absolute inset-x-[-20%] top-[68%] h-[18%] rounded-[50%] bg-bone/15 blur-3xl"
        />

        {/* Front ridge is twice the viewport tall so it can sweep up and become the next section's background */}
        <div data-front className="absolute inset-x-0 top-0 z-20 h-[200%]">
          <svg
            className="block h-1/2 w-full"
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="xMidYMax slice"
            aria-hidden
          >
            <path d={front.d} fill="#0c0a09" />
          </svg>
          <div className="-mt-px h-1/2 bg-forest" />
        </div>

        <div
          data-scroll-hint
          className="absolute inset-x-0 bottom-6 z-30 flex flex-col items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.4em] text-sand/70"
        >
          Scroll to begin the trail
          <span className="relative block h-10 w-px overflow-hidden bg-sand/20">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollhint_1.6s_ease-in-out_infinite] bg-ember" />
          </span>
        </div>
      </section>
    </>
  );
}

function Layer({ layer }: { layer: (typeof layers)[number] }) {
  const gid = `grad-${layer.id}`;
  return (
    <div data-layer={layer.id} className="absolute inset-0 will-change-transform">
      <svg
        data-layer-inner
        // On phones only a narrow slice of the ridge shows. Widen the fort's layer and anchor it right,
        // so the summit and its fort sit inside the screen instead of on the edge.
        className={`absolute inset-0 h-full w-full ${layer.fort ? "max-md:left-auto max-md:w-[180%]" : ""}`}
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMax slice"
        aria-hidden
      >
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.45" stopColor={layer.top} />
            <stop offset="1" stopColor={layer.bottom} />
          </linearGradient>
        </defs>
        <path d={layer.ridge.d} fill={`url(#${gid})`} />
        {layer.fort && (
          <Fort
            x={layer.fort.x - 14}
            y={layer.fort.y + 4}
            width={96}
            height={26}
            fill={layer.top}
            flagClassName="hero-flag"
          />
        )}
      </svg>
    </div>
  );
}
