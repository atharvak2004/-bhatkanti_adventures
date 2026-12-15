"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useReveal } from "@/lib/useReveal";
import { milestones, stats, team, values } from "@/lib/data";
import PageHero from "../PageHero";
import { SectionLabel } from "./TripDetail";
import { photos } from "@/lib/photos";

const avatarColors = ["#ff6a13", "#c2410c", "#ffb21e", "#7a4a1d"];

export default function AboutContent() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      // Sticky year that rolls to the milestone in view
      gsap.utils.toArray<HTMLElement>("[data-milestone]").forEach((m, i) => {
        ScrollTrigger.create({
          trigger: m,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (!self.isActive) return;
            gsap.to("[data-years]", { yPercent: (-100 / milestones.length) * i, duration: 0.7, ease: "power3.inOut" });
            gsap.to("[data-milestone]", { opacity: (j) => (j === i ? 1 : 0.3), duration: 0.5 });
          },
        });
      });

      const counters = gsap.utils.toArray<HTMLElement>("[data-count]");
      if (prefersReducedMotion()) {
        counters.forEach((el) => (el.textContent = Number(el.dataset.count).toLocaleString("en-IN")));
        return;
      }
      counters.forEach((el) => {
        const obj = { v: 0 };
        gsap.to(obj, {
          v: Number(el.dataset.count),
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = Math.round(obj.v).toLocaleString("en-IN")),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-tilt]").forEach((card) => {
        const rx = gsap.quickTo(card, "rotateX", { duration: 0.5, ease: "power3.out" });
        const ry = gsap.quickTo(card, "rotateY", { duration: 0.5, ease: "power3.out" });
        card.addEventListener("pointermove", (e) => {
          const r = card.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 14);
          rx(-((e.clientY - r.top) / r.height - 0.5) * 14);
        });
        card.addEventListener("pointerleave", () => {
          rx(0);
          ry(0);
        });
      });
    },
    { scope: root },
  );

  return (
    <main ref={root}>
      <PageHero
        eyebrow="About us"
        title="We are Bhatkanti"
        marathi="भटकंतीप्रेमींचा परिवार"
        intro="A trekking community that started with twelve friends and one fort, and grew into thousands of people who would rather spend Sunday on a ridge."
        photo={photos.trekker}
      />

      {/* Manifesto */}
      <section className="bg-forest px-5 py-24 md:px-8 md:py-36">
        <div className="mx-auto max-w-5xl text-center">
          <p data-reveal className="font-marathi text-3xl text-sun">भटकंती</p>
          <p data-split className="mt-6 font-display text-4xl leading-tight text-bone md:text-6xl">
            Bhatkanti means wandering, taking your time and noticing everything along the way.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-bone px-5 py-24 text-forest md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionLabel>Our journey</SectionLabel>
          <div className="mt-12 grid gap-10 md:grid-cols-12">
            <div className="hidden md:col-span-5 md:block">
              <div className="sticky top-[30vh] h-[1em] overflow-hidden font-display text-[10rem] font-semibold leading-none text-ember">
                <div data-years>
                  {milestones.map((m) => (
                    <div key={m.year} className="h-[1em]">
                      {m.year}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <ol className="md:col-span-7">
              {milestones.map((m) => (
                <li key={m.year} data-milestone className="flex min-h-[50vh] flex-col justify-center border-l border-forest/15 pl-8 md:pl-12">
                  <p className="font-display text-5xl font-semibold text-ember md:hidden">{m.year}</p>
                  <h3 className="font-display text-4xl font-semibold md:text-5xl">{m.title}</h3>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-forest/70">{m.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="bg-sand px-5 py-20 text-forest md:px-8">
        <dl data-stagger className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dd className="font-display text-5xl font-semibold md:text-6xl">
                <span data-count={s.value}>0</span>
                <span className="text-ember">{s.suffix}</span>
              </dd>
              <dt className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-forest/60">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Values */}
      <section className="bg-moss px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionLabel light>What we believe</SectionLabel>
          <h2 data-split className="mt-5 max-w-3xl font-display text-5xl font-semibold text-bone md:text-7xl">
            The trail <span className="font-brush text-sun">rules</span>
          </h2>
          <div data-stagger className="mt-14 grid gap-px overflow-hidden rounded-[28px] bg-sand/15 md:grid-cols-2">
            {values.map((v, i) => (
              <div key={v.title} className="bg-moss p-8 md:p-12">
                <span className="font-display text-xl italic text-sun">0{i + 1}</span>
                <h3 className="mt-4 font-display text-3xl text-bone">{v.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-sand/70">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-bone px-5 py-24 text-forest md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionLabel>The people</SectionLabel>
          <h2 data-split className="mt-5 font-display text-5xl font-semibold md:text-7xl">
            Your trek leaders
          </h2>
          <div data-stagger className="mt-14 grid gap-6 [perspective:1000px] sm:grid-cols-2 lg:grid-cols-4">
            {team.map((p, i) => (
              <div key={p.name} data-tilt className="rounded-[28px] bg-sand p-7 [transform-style:preserve-3d]">
                <div
                  className="grid size-20 place-items-center rounded-full font-display text-3xl font-semibold text-bone"
                  style={{ background: avatarColors[i % avatarColors.length] }}
                >
                  {p.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </div>
                <h3 className="mt-8 font-display text-2xl font-semibold">{p.name}</h3>
                <p className="text-sm font-semibold text-ember">{p.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-forest/70">{p.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ember px-5 py-24 text-center md:px-8 md:py-32">
        <p data-reveal className="font-marathi text-3xl text-ink/80">चला, भटकंतीला निघूया</p>
        <h2 data-split className="mx-auto mt-4 max-w-4xl font-display text-5xl font-semibold text-bone md:text-8xl">
          Come wander with us.
        </h2>
        <div data-reveal className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/trips" className="rounded-full bg-forest px-7 py-4 text-sm font-semibold text-bone transition hover:bg-ink">
            See upcoming trips
          </Link>
          <Link href="/contact" className="rounded-full border border-bone/50 px-7 py-4 text-sm font-semibold text-bone transition hover:bg-bone hover:text-forest">
            Get in touch
          </Link>
        </div>
      </section>
    </main>
  );
}
