"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap, Flip, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useReveal } from "@/lib/useReveal";
import { destinations, difficultyLabel, tripsFor, type Destination, type DestinationKind } from "@/lib/data";
import PageHero from "../PageHero";
import { PhotoImg } from "../PhotoImg";
import { photos } from "@/lib/photos";

const kinds: DestinationKind[] = ["Fort", "Peak", "Jungle", "Waterfall"];

export default function DestinationsIndex() {
  const root = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const flipState = useRef<{ state: ReturnType<typeof Flip.getState>; height: number } | null>(null);
  const [kind, setKind] = useState<DestinationKind | null>(null);

  useReveal(root);

  const choose = (k: DestinationKind | null) => {
    if (grid.current && !prefersReducedMotion()) {
      const cards = grid.current.querySelectorAll("[data-dest-card]");
      gsap.getTweensOf(cards).forEach((t) => t.progress(1).kill());
      flipState.current = { state: Flip.getState(cards), height: grid.current.offsetHeight };
    }
    setKind(k);
  };

  // A plain layout effect so React's dev double-invoke can't revert the running Flip.
  useLayoutEffect(() => {
    const saved = flipState.current;
    const el = grid.current;
    if (!saved || !el) return;
    flipState.current = null;
    const endHeight = el.offsetHeight;
    Flip.from(saved.state, {
      duration: 0.7,
      ease: "power3.inOut",
      absolute: true,
      scale: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.9, duration: 0.3 }),
    });
    gsap.fromTo(el, { height: saved.height }, { height: endHeight, duration: 0.7, ease: "power3.inOut", clearProps: "height" });
  }, [kind]);

  // Cards rise in with a slight tilt, and each photo drifts inside its frame while scrolling
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>("[data-dest-card]").forEach((card) => {
        gsap.from(card, {
          y: 120,
          rotate: 2,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 92%" },
        });
        gsap.fromTo(
          card.querySelector("img"),
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: "none",
            scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    },
    { scope: root },
  );

  const shown = destinations.filter((d) => !kind || d.kind === kind);

  return (
    <main ref={root}>
      <PageHero
        eyebrow="Where we wander"
        title="Destinations"
        marathi="सह्याद्रीची ठिकाणं"
        intro="Hill forts that shaped Swarajya, the highest peak in the state, forests so dense they dim the day, and waterfalls that only switch on in the rain."
        photo={photos.valley}
      />

      <section className="bg-forest px-5 pb-28 pt-16 md:px-8 md:pb-40">
        <div className="mx-auto max-w-7xl">
          <div data-reveal className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Chip active={kind === null} onClick={() => choose(null)}>
                All · {destinations.length}
              </Chip>
              {kinds.map((k) => (
                <Chip key={k} active={kind === k} onClick={() => choose(k)}>
                  {k}s · {destinations.filter((d) => d.kind === k).length}
                </Chip>
              ))}
            </div>
            <p className="text-sm text-sand/50" aria-live="polite">
              Showing {shown.length} of {destinations.length}
            </p>
          </div>

          <div ref={grid} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {destinations.map((d, i) => (
              <DestinationCard
                key={d.slug}
                dest={d}
                index={i}
                hidden={!!kind && d.kind !== kind}
                // Stagger the middle column down for a staircase rhythm on wide screens
                offset={!kind && i % 3 === 1}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-moss px-5 py-24 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          {[
            ["Forts", "Climb the strongholds of Swarajya, each with its own gates, temples and legends."],
            ["Peaks", "Chase sunrise above the clouds on the highest summits of the Sahyadris."],
            ["Forests & falls", "Walk under monsoon canopies and stand at the edge of the plunge pools."],
          ].map(([t, b]) => (
            <div key={t} data-reveal className="border-t border-ember/40 pt-6">
              <h3 className="font-display text-3xl uppercase text-bone">{t}</h3>
              <p className="mt-3 leading-relaxed text-sand/70">{b}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function DestinationCard({
  dest,
  index,
  hidden,
  offset,
}: {
  dest: Destination;
  index: number;
  hidden: boolean;
  offset: boolean;
}) {
  const count = tripsFor(dest.slug).length;
  return (
    <Link
      data-dest-card
      href={`/destinations/${dest.slug}`}
      className={`group relative block h-[72vh] min-h-[480px] max-h-[760px] overflow-hidden rounded-[32px] bg-moss ${
        hidden ? "hidden" : ""
      } ${offset ? "lg:translate-y-20" : ""}`}
    >
      <div className="absolute -inset-y-[8%] inset-x-0 transition-transform duration-[1200ms] ease-out group-hover:scale-110">
        <PhotoImg photo={dest.photo} width={960} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />
      <div className="absolute inset-0 bg-ember/0 mix-blend-multiply transition-colors duration-700 group-hover:bg-ember/25" />

      {/* Top row */}
      <div className="absolute inset-x-5 top-5 flex items-start justify-between">
        <span className="font-display text-sm tracking-[0.2em] text-bone/80">{String(index + 1).padStart(2, "0")}</span>
        <span className="rounded-full bg-ink/50 px-3 py-1 text-xs font-semibold text-bone backdrop-blur">
          {dest.kind}
          {dest.altitude ? ` · ${dest.altitude}` : ""}
        </span>
      </div>

      {/* Bottom content: details slide up on hover */}
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
        <p className="font-marathi text-2xl text-ember">{dest.marathi}</p>
        <h3
          className={`mt-1 font-display font-semibold uppercase leading-none text-bone ${
            dest.name.length > 12 ? "text-[1.9rem] xl:text-[2.4rem]" : "text-4xl md:text-5xl"
          }`}
        >
          {dest.name}
        </h3>
        <p className="mt-2 text-sm text-sand/70">{dest.region}</p>

        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <p className="pt-4 text-sm leading-relaxed text-sand/85">{dest.summary}</p>
            <dl className="mt-4 flex gap-6 text-xs text-sand/70">
              <div>
                <dt className="uppercase tracking-[0.2em] text-sand/45">Best</dt>
                <dd className="mt-1 text-bone">{dest.bestSeason}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.2em] text-sand/45">Level</dt>
                <dd className="mt-1 text-bone">{difficultyLabel(dest.difficulty)}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-sand/15 pt-4">
          <span className="text-xs font-semibold text-sand/70">
            {count ? `${count} upcoming ${count === 1 ? "trip" : "trips"}` : "Private treks only"}
          </span>
          <span className="grid size-11 place-items-center rounded-full bg-ember text-bone transition-transform duration-500 group-hover:-rotate-45">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-4 py-2 text-sm transition ${
        active ? "border-ember bg-ember text-bone" : "border-sand/20 text-sand/80 hover:border-sand/50"
      }`}
    >
      {children}
    </button>
  );
}
