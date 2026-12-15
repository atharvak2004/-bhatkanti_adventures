"use client";

import type { RefObject } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion, roomyMasks } from "./gsap";

/**
 * Shared scroll animations for content pages. Inside `scope`:
 * - [data-reveal]          fades up when it enters the viewport
 * - [data-stagger]         its children fade up one after another
 * - [data-split]           headline lines slide up from a mask
 * - [data-parallax="0.2"]  drifts vertically while scrolling (value = strength)
 * - [data-draw]            vertical line that grows with scroll
 */
export function useReveal(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const split = roomyMasks(SplitText.create(el, { type: "lines", mask: "lines" }));
        gsap.from(split.lines, {
          yPercent: 135,
          duration: 1.1,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) => {
        gsap.from(el.children, {
          y: 50,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const strength = Number(el.dataset.parallax) || 0.2;
        gsap.fromTo(
          el,
          { yPercent: -strength * 50 },
          {
            yPercent: strength * 50,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "50% 0%",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top 70%", end: "bottom 70%", scrub: true },
          },
        );
      });
    },
    { scope, dependencies: deps, revertOnUpdate: true },
  );
}
