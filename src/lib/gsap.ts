"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(
  ScrollTrigger,
  SplitText,
  DrawSVGPlugin,
  MotionPathPlugin,
  Flip,
  useGSAP,
);

/**
 * SplitText masks clip to the line box. Display fonts draw taller than tight line-heights,
 * so give each mask some room above and below (cancelled by negative margins, so layout is unchanged).
 */
export const roomyMasks = (split: SplitText) => {
  gsap.set(split.masks, {
    paddingTop: "0.2em",
    paddingBottom: "0.16em",
    marginTop: "-0.2em",
    marginBottom: "-0.16em",
    paddingInline: "0.06em",
    marginInline: "-0.06em",
  });
  return split;
};

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin, Flip, useGSAP };
