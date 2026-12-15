"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion, roomyMasks } from "@/lib/gsap";
import { sahyadriRidge } from "@/lib/ridge";
import { Fort } from "./Fort";
import { Logo } from "./Nav";
import { site, whatsappLink } from "@/lib/site";

const ridgeBack = sahyadriRidge({ seed: 91, width: 1440, height: 400, base: 330, variance: 160 });
const ridgeFront = sahyadriRidge({ seed: 97, width: 1440, height: 400, base: 400, variance: 120 });

const contacts = [
  { label: "Chat on WhatsApp", href: whatsappLink("Namaskar! I would like to join a trek."), primary: true },
  { label: "Follow on Instagram", href: site.instagram, primary: false },
  { label: "Email us", href: `mailto:${site.email}`, primary: false },
];

export default function Join() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        "[data-join-panel]",
        { clipPath: "inset(18% 12% 18% 12% round 48px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 15%", scrub: true },
        },
      );

      const split = roomyMasks(SplitText.create("[data-join-title]", { type: "chars,words", mask: "words" }));
      gsap.from(split.chars, {
        yPercent: 135,
        rotate: 8,
        duration: 1,
        stagger: 0.025,
        ease: "power4.out",
        scrollTrigger: { trigger: "[data-join-title]", start: "top 75%" },
      });

      // The badge floats gently once it is in view
      gsap.to("[data-join-badge] > span", {
        y: -14,
        rotate: 3,
        duration: 2.6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.from("[data-join-fade]", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: "[data-join-title]", start: "top 70%" },
      });

      gsap.fromTo(
        "[data-join-ridge]",
        { yPercent: (i) => 40 + i * 30 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 60%", end: "bottom bottom", scrub: true },
        },
      );

      // Magnetic buttons
      gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * 0.35);
          yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
        };
        const leave = () => {
          xTo(0);
          yTo(0);
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="join" className="relative bg-bone">
      <div data-join-panel className="relative overflow-hidden bg-ember text-bone">
        <div className="relative z-10 mx-auto flex min-h-svh max-w-7xl flex-col items-center justify-center px-5 pb-[28vh] pt-32 text-center md:px-8">
          <div data-join-fade data-join-badge className="mb-6">
            <Logo className="size-40 drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)] md:size-52" />
          </div>
          <p data-join-fade className="font-marathi text-2xl text-ink/80 md:text-3xl">
            चला, भटकंतीला!
          </p>
          <h2
            data-join-title
            className="mt-4 font-display text-[16vw] font-semibold leading-[0.85] tracking-tight md:text-[10vw]"
          >
            Ready to <span className="font-brush">wander?</span>
          </h2>
          <p data-join-fade className="mt-8 max-w-xl text-lg leading-relaxed text-bone/90">
            Join our community for trek announcements, early-bird seats and the occasional photo of fog rolling
            over a fort.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {contacts.map((c) => (
              <div key={c.label} data-join-fade>
                <a
                  data-magnetic
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className={`inline-block rounded-full px-7 py-4 text-sm font-semibold transition-colors ${
                    c.primary
                      ? "bg-forest text-bone hover:bg-ink"
                      : "border border-bone/50 text-bone hover:bg-bone hover:text-forest"
                  }`}
                >
                  {c.label}
                </a>
              </div>
            ))}
          </div>
        </div>

        <svg
          data-join-ridge
          className="absolute inset-x-0 bottom-0 h-[34vh] w-full"
          viewBox="0 0 1440 400"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden
        >
          <path d={ridgeBack.d} fill="#b5532a" />
        </svg>
        <svg
          data-join-ridge
          className="absolute inset-x-0 bottom-0 h-[26vh] w-full"
          viewBox="0 0 1440 400"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden
        >
          <path d={ridgeFront.d} fill="#0c0a09" />
          <Fort x={420} y={ridgeFront.yAt(420) + 2} width={110} height={20} fill="#0c0a09" flag="#ffb21e" />
        </svg>
      </div>
    </section>
  );
}
