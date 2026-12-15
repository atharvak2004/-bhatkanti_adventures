"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion, roomyMasks } from "@/lib/gsap";
import type { Art } from "@/lib/data";
import type { Photo } from "@/lib/photos";
import { Landscape } from "./Landscape";
import { PhotoCredit, PhotoImg } from "./PhotoImg";

type Props = {
  eyebrow: string;
  title: string;
  marathi?: string;
  intro?: string;
  /** Illustrated background (used when there is no photo) */
  art?: Art;
  /** Photo background */
  photo?: Photo;
  crumbs?: { href: string; label: string }[];
  children?: ReactNode;
  tall?: boolean;
};

export default function PageHero({ eyebrow, title, marathi, intro, art, photo, crumbs, children, tall = false }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const split = roomyMasks(SplitText.create("[data-hero-title]", { type: "lines,words", mask: "lines" }));

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };

      if (photo) {
        // Photo settles in from a slight zoom, then drifts slower than the page
        tl.fromTo("[data-hero-photo]", { scale: 1.18 }, { scale: 1, duration: 2.2, ease: "power3.out" }, 0);
        gsap.to("[data-hero-photo-wrap]", { yPercent: 18, ease: "none", scrollTrigger: st });
      } else {
        tl.from("[data-art-layer]", { yPercent: 25, duration: 1.6, stagger: 0.08 }, 0).from(
          "[data-art-sun]",
          { yPercent: 80, opacity: 0, duration: 1.6 },
          0,
        );
        // Layered parallax as the hero scrolls away
        gsap.utils.toArray<SVGGElement>("[data-art-layer]").forEach((layer, i) => {
          gsap.to(layer, { y: (i + 1) * 60, ease: "none", scrollTrigger: st });
        });
        gsap.to("[data-art-sun]", { y: 140, ease: "none", scrollTrigger: st });
      }

      tl.from(split.lines, { yPercent: 135, duration: 1.1, stagger: 0.1 }, 0.15).from(
        "[data-hero-in]",
        { y: 24, opacity: 0, duration: 0.9, stagger: 0.08 },
        0.4,
      );

      gsap.to("[data-hero-copy]", { yPercent: -30, opacity: 0, ease: "none", scrollTrigger: st });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className={`relative flex overflow-hidden bg-forest ${tall ? "min-h-svh" : "min-h-[82svh]"}`}
    >
      {photo ? (
        <div data-hero-photo-wrap className="absolute inset-0">
          <div data-hero-photo className="absolute inset-0">
            <PhotoImg photo={photo} width={1920} priority />
          </div>
        </div>
      ) : (
        art && (
          <div className="absolute inset-0">
            <Landscape art={art} wide />
          </div>
        )
      )}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${
          photo ? "from-ink/70 via-ink/35 to-forest" : "from-ink/60 via-ink/25 to-forest"
        }`}
      />
      {photo && <PhotoCredit photo={photo} className="absolute bottom-3 right-5 z-10 hidden md:block" />}

      <div data-hero-copy className="relative mx-auto flex w-full max-w-7xl flex-col justify-end px-5 pb-14 pt-32 md:px-8 md:pb-20">
        {crumbs && (
          <nav data-hero-in aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-sand/70">
            {crumbs.map((c) => (
              <span key={c.href} className="flex items-center gap-2">
                <Link href={c.href} className="transition hover:text-bone">
                  {c.label}
                </Link>
                <span className="text-sand/40">/</span>
              </span>
            ))}
            <span className="text-bone">{title}</span>
          </nav>
        )}
        <p data-hero-in className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-bone/85">
          <span className="h-px w-8 bg-ember" />
          {eyebrow}
        </p>
        {marathi && (
          <p data-hero-in className="mt-4 font-marathi text-3xl text-bone/90 md:text-4xl">
            {marathi}
          </p>
        )}
        <h1
          data-hero-title
          className="mt-2 max-w-5xl font-display text-6xl font-semibold leading-[0.9] tracking-tight text-bone md:text-8xl lg:text-9xl"
        >
          {title}
        </h1>
        {intro && (
          <p data-hero-in className="mt-6 max-w-xl text-lg leading-relaxed text-sand/85">
            {intro}
          </p>
        )}
        {children && (
          <div data-hero-in className="mt-8">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
