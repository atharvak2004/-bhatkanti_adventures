"use client";

import Link from "next/link";
import { useRef } from "react";
import { useReveal } from "@/lib/useReveal";
import { destinations, difficultyLabel, tripsFor, type Destination } from "@/lib/data";
import PageHero from "../PageHero";
import Gallery from "../Gallery";
import { Landscape } from "../Landscape";
import { TripCard } from "../TripCard";
import { SectionLabel } from "./TripDetail";
import { PhotoImg } from "../PhotoImg";

export default function DestinationDetail({ dest }: { dest: Destination }) {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  const upcoming = tripsFor(dest.slug);
  const idx = destinations.findIndex((d) => d.slug === dest.slug);
  const next = destinations[(idx + 1) % destinations.length];

  return (
    <main ref={root}>
      <PageHero
        eyebrow={`${dest.kind} · ${dest.region}`}
        title={dest.name}
        marathi={dest.marathi}
        intro={dest.summary}
        photo={dest.photo}
        tall
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/destinations", label: "Destinations" },
        ]}
      >
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          {[
            ["Altitude", dest.altitude ?? "—"],
            ["Base village", dest.base],
            ["Best season", dest.bestSeason],
            ["Level", difficultyLabel(dest.difficulty)],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.25em] text-sand/55">{k}</dt>
              <dd className="mt-1 font-display text-xl text-bone">{v}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      {/* Story */}
      <section className="bg-bone px-5 py-24 text-forest md:px-8 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <SectionLabel>The story</SectionLabel>
              <p data-reveal className="mt-6 font-marathi text-6xl leading-tight text-ember md:text-7xl">
                {dest.marathi}
              </p>
            </div>
          </div>
          <div className="space-y-8 md:col-span-8">
            {dest.story.map((p, i) =>
              i === 0 ? (
                <p key={i} data-split className="font-display text-3xl leading-snug md:text-4xl">
                  {p}
                </p>
              ) : (
                <p key={i} data-reveal className="text-lg leading-relaxed text-forest/75">
                  {p}
                </p>
              ),
            )}
          </div>
        </div>

        <div className="mx-auto mt-20 max-w-7xl overflow-hidden rounded-[32px]">
          <div className="relative h-[55vh] overflow-hidden">
            <div data-parallax="0.3" className="absolute -inset-y-[15%] inset-x-0">
              <Landscape art={dest.art} wide />
            </div>
            <p className="absolute bottom-6 left-6 font-display text-2xl italic text-bone drop-shadow md:text-3xl">
              {dest.name} · {dest.region}
            </p>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-forest px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionLabel light>Don&apos;t miss</SectionLabel>
          <h2 data-split className="mt-5 font-display text-5xl font-semibold text-bone md:text-7xl">
            Highlights
          </h2>
          <ol data-stagger className="mt-14 grid gap-px overflow-hidden rounded-[28px] bg-sand/15 sm:grid-cols-2 lg:grid-cols-4">
            {dest.highlights.map((h, i) => (
              <li key={h} className="group bg-forest p-8 transition-colors duration-500 hover:bg-moss">
                <span className="font-display text-6xl italic text-sun/80 transition-transform duration-500 group-hover:-translate-y-1 inline-block">
                  {i + 1}
                </span>
                <p className="mt-10 font-display text-2xl text-bone">{h}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Trips */}
      <section className="bg-sand px-5 py-24 text-forest md:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionLabel>Trek with us</SectionLabel>
          <h2 data-split className="mt-5 font-display text-4xl font-semibold md:text-6xl">
            {upcoming.length ? `Upcoming trips to ${dest.name}` : `Planning a trip to ${dest.name}?`}
          </h2>
          {upcoming.length ? (
            <div data-stagger className="mt-10 grid gap-6 md:grid-cols-3">
              {upcoming.map((t) => (
                <TripCard key={t.slug} trip={t} />
              ))}
            </div>
          ) : (
            <div data-reveal className="mt-8 flex flex-col items-start gap-6 rounded-[28px] bg-bone p-8 md:flex-row md:items-center md:justify-between">
              <p className="max-w-xl text-lg text-forest/70">
                No group trips are scheduled here right now. We run private treks for groups, so tell us your dates.
              </p>
              <Link href="/contact" className="rounded-full bg-ember px-7 py-4 text-sm font-semibold text-bone transition hover:bg-forest">
                Plan a private trek
              </Link>
            </div>
          )}
        </div>
      </section>

      <Gallery photos={dest.gallery} eyebrow={`${dest.name} in photos`} title="Gallery" />

      {/* Next destination */}
      <Link href={`/destinations/${next.slug}`} className="group relative block overflow-hidden bg-ink">
        <div className="absolute inset-0 opacity-40 transition duration-700 group-hover:scale-105 group-hover:opacity-70">
          <PhotoImg photo={next.photo} width={1920} />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sun">Next destination</p>
          <p className="mt-4 flex items-center gap-6 font-display text-6xl font-semibold text-bone md:text-9xl">
            {next.name}
            <span className="text-4xl transition-transform duration-500 group-hover:translate-x-4 md:text-7xl">→</span>
          </p>
          <p className="mt-2 font-marathi text-2xl text-sand/80">{next.marathi}</p>
        </div>
      </Link>
    </main>
  );
}
