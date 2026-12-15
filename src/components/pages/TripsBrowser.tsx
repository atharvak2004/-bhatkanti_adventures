"use client";

import Link from "next/link";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap, Flip, prefersReducedMotion } from "@/lib/gsap";
import { useReveal } from "@/lib/useReveal";
import {
  destinations,
  difficultyLabel,
  formatPrice,
  getDestination,
  trips,
  type Difficulty,
  type TripType,
} from "@/lib/data";
import PageHero from "../PageHero";
import { DifficultyMeter, TripCard } from "../TripCard";
import { photos } from "@/lib/photos";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const monthKey = (iso: string) => iso.slice(0, 7);
const monthName = (key: string) => `${MONTHS_LONG[Number(key.slice(5, 7)) - 1]} ${key.slice(0, 4)}`;

const types: TripType[] = ["Day trek", "Night trek", "Weekend"];
const levels: Difficulty[] = [1, 2, 3];

export default function TripsBrowser() {
  const root = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const flipState = useRef<{ state: ReturnType<typeof Flip.getState>; height: number } | null>(null);

  const [level, setLevel] = useState<Difficulty | null>(null);
  const [type, setType] = useState<TripType | null>(null);
  const [month, setMonth] = useState<string | null>(null);

  const sorted = useMemo(() => [...trips].sort((a, b) => a.start.localeCompare(b.start)), []);
  const monthKeys = useMemo(() => [...new Set(sorted.map((t) => monthKey(t.start)))], [sorted]);

  const matches = (t: (typeof trips)[number]) =>
    (level === null || t.difficulty === level) &&
    (type === null || t.type === type) &&
    (month === null || monthKey(t.start) === month);
  const visibleCount = sorted.filter(matches).length;

  // Record card positions before React re-renders, then animate from them.
  const withFlip = (fn: () => void) => {
    if (grid.current && !prefersReducedMotion()) {
      // Finish any scroll-reveal still running on the cards so it can't fight the Flip.
      gsap.getTweensOf(grid.current.querySelectorAll("[data-card]")).forEach((t) => t.progress(1).kill());
      flipState.current = {
        state: Flip.getState(grid.current.querySelectorAll("[data-card]")),
        height: grid.current.offsetHeight,
      };
    }
    fn();
  };

  // A plain layout effect (not useGSAP) so React's dev double-invoke can't revert the running Flip.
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
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.5, delay: 0.2 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.85, duration: 0.35 }),
    });
    // Cards are absolutely positioned while flipping, so tween the grid's height to avoid a collapse.
    gsap.fromTo(el, { height: saved.height }, { height: endHeight, duration: 0.7, ease: "power3.inOut", clearProps: "height" });
  }, [level, type, month]);

  useReveal(root);

  const clear = () =>
    withFlip(() => {
      setLevel(null);
      setType(null);
      setMonth(null);
    });

  return (
    <main ref={root}>
      <PageHero
        eyebrow="Season 2026 – 27"
        title="Upcoming trips"
        marathi="पुढची भटकंती"
        intro="Night climbs, fort camping, heritage walks and monsoon trails. Every trip includes travel, food and certified trek leaders."
        photo={photos.cliffs}
      >
        <div className="flex flex-wrap gap-6 text-sm text-sand/80">
          <span>
            <strong className="font-display text-2xl text-bone">{trips.length}</strong> trips
          </span>
          <span>
            <strong className="font-display text-2xl text-bone">{new Set(trips.map((t) => t.destination)).size}</strong> destinations
          </span>
          <span>
            From <strong className="font-display text-2xl text-bone">{formatPrice(Math.min(...trips.map((t) => t.price)))}</strong>
          </span>
        </div>
      </PageHero>

      <section className="relative bg-sand pb-28 text-forest">
        {/* Filters */}
        <div
          className="sticky z-30 border-b border-forest/10 bg-sand/90 backdrop-blur-md transition-[top] duration-500"
          style={{ top: "var(--nav-h, 72px)" }}
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 px-5 py-4 md:px-8">
            <FilterGroup label="Level">
              <Chip active={level === null} onClick={() => withFlip(() => setLevel(null))}>All</Chip>
              {levels.map((l) => (
                <Chip key={l} active={level === l} onClick={() => withFlip(() => setLevel(l))}>
                  {difficultyLabel(l)}
                </Chip>
              ))}
            </FilterGroup>
            <FilterGroup label="Type">
              <Chip active={type === null} onClick={() => withFlip(() => setType(null))}>All</Chip>
              {types.map((t) => (
                <Chip key={t} active={type === t} onClick={() => withFlip(() => setType(t))}>
                  {t}
                </Chip>
              ))}
            </FilterGroup>
            <FilterGroup label="Month">
              <Chip active={month === null} onClick={() => withFlip(() => setMonth(null))}>All</Chip>
              {monthKeys.map((m) => (
                <Chip key={m} active={month === m} onClick={() => withFlip(() => setMonth(m))}>
                  {MONTHS[Number(m.slice(5, 7)) - 1]}
                </Chip>
              ))}
            </FilterGroup>
            <p className="ml-auto text-sm font-semibold text-forest/60" aria-live="polite">
              {visibleCount} {visibleCount === 1 ? "trip" : "trips"}
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-5 pt-12 md:px-8">
          <div ref={grid} data-stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sorted.map((t) => (
              <TripCard key={t.slug} trip={t} className={matches(t) ? "" : "hidden"} />
            ))}
          </div>
          {visibleCount === 0 && (
            <div className="rounded-3xl border border-dashed border-forest/25 p-12 text-center">
              <p className="font-display text-3xl">No trail matches that.</p>
              <p className="mt-2 text-forest/60">Try a different month or level.</p>
              <button onClick={clear} className="mt-6 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-bone">
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Season calendar */}
      <section className="bg-forest px-5 py-28 md:px-8 md:py-36">
        <div className="mx-auto max-w-7xl">
          <p data-reveal className="text-xs font-semibold uppercase tracking-[0.35em] text-ember">
            Season calendar
          </p>
          <h2 data-split className="mt-5 max-w-3xl font-display text-5xl font-semibold leading-[0.95] text-bone md:text-7xl">
            Every weekend, <span className="font-brush text-sun">a new fort</span>.
          </h2>

          <div className="mt-16 space-y-14">
            {monthKeys.map((m) => (
              <div key={m}>
                <h3 data-reveal className="mb-4 font-display text-2xl italic text-sand/70">
                  {monthName(m)}
                </h3>
                <ul data-stagger className="border-t border-sand/15">
                  {sorted
                    .filter((t) => monthKey(t.start) === m)
                    .map((t) => {
                      const d = getDestination(t.destination)!;
                      return (
                        <li key={t.slug} className="border-b border-sand/15">
                          <Link
                            href={`/trips/${t.slug}`}
                            className="group relative grid grid-cols-[5rem_1fr_auto] items-center gap-4 overflow-hidden py-6 md:grid-cols-[8rem_1fr_10rem_8rem_3rem]"
                          >
                            <span className="absolute inset-0 origin-left scale-x-0 bg-sand/5 transition-transform duration-500 group-hover:scale-x-100" />
                            <span className="relative font-display text-xl text-sun">{t.date}</span>
                            <span className="relative">
                              <span className="block font-display text-2xl text-bone md:text-3xl">{d.name}</span>
                              <span className="text-sm text-sand/60">
                                {t.type} · {t.distance}
                              </span>
                            </span>
                            <span className="relative hidden md:block">
                              <DifficultyMeter level={t.difficulty} light />
                            </span>
                            <span className="relative font-display text-xl text-bone">{formatPrice(t.price)}</span>
                            <span className="relative hidden size-10 place-items-center rounded-full border border-sand/25 text-bone transition group-hover:-rotate-45 group-hover:border-ember group-hover:bg-ember md:grid">
                              →
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                </ul>
              </div>
            ))}
          </div>

          <div data-reveal className="mt-20 flex flex-col items-start justify-between gap-6 rounded-[32px] bg-moss p-8 md:flex-row md:items-center md:p-12">
            <div>
              <p className="font-display text-3xl text-bone md:text-4xl">Can&apos;t make these dates?</p>
              <p className="mt-2 text-sand/70">
                We run private treks for groups to any of our {destinations.length} destinations.
              </p>
            </div>
            <Link href="/contact" className="rounded-full bg-ember px-7 py-4 text-sm font-semibold text-bone transition hover:bg-sun hover:text-ink">
              Plan a private trek
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-forest/50">{label}</span>
      {children}
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
        active ? "border-forest bg-forest text-bone" : "border-forest/20 text-forest/80 hover:border-forest/50"
      }`}
    >
      {children}
    </button>
  );
}
