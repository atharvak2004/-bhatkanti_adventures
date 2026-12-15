"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useReveal } from "@/lib/useReveal";
import { difficultyLabel, formatPrice, trips, type Destination, type Trip } from "@/lib/data";
import { whatsappLink } from "@/lib/site";
import PageHero from "../PageHero";
import Gallery from "../Gallery";
import { DifficultyMeter, TripCard } from "../TripCard";

const BATCH_SIZE = 30;

export default function TripDetail({ trip, dest }: { trip: Trip; dest: Destination }) {
  const root = useRef<HTMLElement>(null);
  useReveal(root, [trip.slug]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-seats-bar]", {
        scaleX: 0,
        duration: 1.4,
        ease: "power3.out",
        delay: 0.6,
      });
      gsap.from("[data-itin-dot]", {
        scale: 0,
        duration: 0.5,
        ease: "back.out(3)",
        stagger: 0.25,
        scrollTrigger: { trigger: "[data-itinerary]", start: "top 70%" },
      });
    },
    { scope: root, dependencies: [trip.slug], revertOnUpdate: true },
  );

  const others = trips.filter((t) => t.slug !== trip.slug).slice(0, 3);
  const booked = BATCH_SIZE - trip.seatsLeft;
  const soon = trip.status === "soon";

  return (
    <main ref={root}>
      <PageHero
        eyebrow={`${trip.type} · ${trip.date}`}
        title={trip.title}
        marathi={dest.marathi}
        intro={trip.tagline}
        photo={dest.photo}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/trips", label: "Trips" },
        ]}
      >
        <dl className="flex flex-wrap gap-x-10 gap-y-4 text-sand/80">
          {[
            ["Duration", trip.duration],
            ["Distance", trip.distance],
            ["Altitude", dest.altitude ?? dest.kind],
            ["Level", difficultyLabel(trip.difficulty)],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.25em] text-sand/55">{k}</dt>
              <dd className="mt-1 font-display text-xl text-bone">{v}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section className="bg-bone px-5 py-20 text-forest md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_380px]">
          <div className="min-w-0 space-y-24">
            {/* Overview */}
            <div>
              <SectionLabel>About this trek</SectionLabel>
              <p data-split className="mt-5 font-display text-3xl leading-tight md:text-4xl">
                {dest.summary}
              </p>
              <p data-reveal className="mt-6 max-w-2xl text-lg leading-relaxed text-forest/70">
                {dest.story[0]}
              </p>
              <Link
                data-reveal
                href={`/destinations/${dest.slug}`}
                className="mt-6 inline-flex items-center gap-2 font-semibold text-ember underline-offset-4 hover:underline"
              >
                Read more about {dest.name} →
              </Link>
            </div>

            {/* Itinerary */}
            <div data-itinerary>
              <SectionLabel>Itinerary</SectionLabel>
              <ol className="relative mt-10">
                <span className="absolute bottom-2 left-[7px] top-2 w-px bg-forest/15" />
                <span data-draw className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-ember" />
                {trip.itinerary.map((step) => (
                  <li key={step.title} data-reveal className="relative pb-12 pl-12 last:pb-0">
                    <span data-itin-dot className="absolute left-0 top-1.5 size-[15px] rounded-full border-[3px] border-bone bg-ember shadow-[0_0_0_1px_rgba(232,116,59,0.5)]" />
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-forest/50">{step.time}</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold md:text-3xl">{step.title}</h3>
                    <p className="mt-2 max-w-xl leading-relaxed text-forest/70">{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Highlights */}
            <div>
              <SectionLabel>Highlights</SectionLabel>
              <ul data-stagger className="mt-8 grid gap-4 sm:grid-cols-2">
                {dest.highlights.map((h, i) => (
                  <li key={h} className="flex items-baseline gap-4 rounded-3xl bg-sand p-6">
                    <span className="font-display text-3xl italic text-ember">0{i + 1}</span>
                    <span className="font-display text-xl">{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Includes / Carry */}
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <SectionLabel>What&apos;s included</SectionLabel>
                <ul data-stagger className="mt-6 space-y-3">
                  {trip.includes.map((x) => (
                    <li key={x} className="flex items-start gap-3">
                      <Check />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <SectionLabel>What to carry</SectionLabel>
                <ul data-stagger className="mt-6 space-y-3">
                  {trip.carry.map((x) => (
                    <li key={x} className="flex items-start gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-forest/40" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Pickup */}
            <div data-reveal className="rounded-[28px] bg-forest p-8 text-sand md:p-10">
              <SectionLabel light>Pickup points</SectionLabel>
              <ul className="mt-5 grid gap-3 md:grid-cols-2">
                {trip.pickup.map((p) => (
                  <li key={p} className="font-display text-xl text-bone">
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-sand/60">Exact pickup details are shared in the WhatsApp group a day before.</p>
            </div>
          </div>

          {/* Booking card */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div data-reveal className="rounded-[28px] bg-forest p-7 text-sand shadow-[0_40px_80px_-40px_rgba(12,10,9,0.7)]">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sand/55">{trip.date}</p>
              <p className="mt-3 font-display text-5xl font-semibold text-bone">
                {formatPrice(trip.price)}
                <span className="ml-2 font-sans text-sm font-normal text-sand/60">per person</span>
              </p>
              <div className="mt-6">
                <DifficultyMeter level={trip.difficulty} light />
              </div>

              {!soon && (
                <div className="mt-6">
                  <div className="flex justify-between text-xs text-sand/60">
                    <span>{booked} booked</span>
                    <span className="font-semibold text-sun">{trip.seatsLeft} seats left</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sand/10">
                    <div
                      data-seats-bar
                      className="h-full origin-left rounded-full bg-ember"
                      style={{ width: `${(booked / BATCH_SIZE) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              <a
                href={whatsappLink(
                  soon
                    ? `Namaskar! Please notify me when bookings open for ${trip.title} (${trip.date}).`
                    : `Namaskar! I'd like to book ${trip.title} on ${trip.date}.`,
                )}
                target="_blank"
                rel="noreferrer"
                className="mt-7 block rounded-full bg-ember px-6 py-4 text-center font-semibold text-bone transition hover:bg-sun hover:text-ink"
              >
                {soon ? "Notify me on WhatsApp" : "Book on WhatsApp"}
              </a>
              <Link
                href="/contact"
                className="mt-3 block rounded-full border border-sand/20 px-6 py-4 text-center text-sm font-semibold text-bone transition hover:bg-sand/10"
              >
                Ask a question
              </Link>
              <p className="mt-5 text-center text-xs leading-relaxed text-sand/50">
                Seats are confirmed with a small advance. Free cancellation up to 72 hours before.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <Gallery photos={dest.gallery} eyebrow={`${dest.name} in photos`} title="From the trail" />

      {/* More trips */}
      <section className="bg-sand px-5 py-24 text-forest md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between gap-6">
            <h2 data-split className="font-display text-4xl font-semibold md:text-6xl">
              More <span className="font-brush">bhatkanti</span>
            </h2>
            <Link href="/trips" className="shrink-0 text-sm font-semibold text-ember underline-offset-4 hover:underline">
              All trips →
            </Link>
          </div>
          <div data-stagger className="mt-10 grid gap-6 md:grid-cols-3">
            {others.map((t) => (
              <TripCard key={t.slug} trip={t} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p data-reveal className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] ${light ? "text-sun" : "text-ember"}`}>
      <span className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 size-5 shrink-0" aria-hidden>
      <circle cx="10" cy="10" r="10" fill="#ff6a13" />
      <path d="M5.5 10.5 8.5 13.5 14.5 7" fill="none" stroke="#fffaf3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
