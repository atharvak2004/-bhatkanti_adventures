"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { features, testimonials } from "@/lib/data";
import { photos, type Photo } from "@/lib/photos";
import { PhotoImg } from "./PhotoImg";

const icons = {
  group: (
    <path d="M16 22a7 7 0 1 0 0-14a7 7 0 0 0 0 14Zm16 0a6 6 0 1 0 0-12a6 6 0 0 0 0 12ZM4 40c0-7 5-12 12-12s12 5 12 12Zm26 0c0-4-1-8-4-11 1 0 3-1 6-1 6 0 12 4 12 12Z" />
  ),
  leaf: (
    <path d="M40 6C20 6 8 16 8 30c0 3 1 6 2 8L6 42l3 2 4-4c2 1 5 2 8 2 14 0 19-14 19-36ZM14 36c6-8 12-14 20-20-6 6-11 13-15 22Z" />
  ),
};

export default function Why() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Headline lines slide past each other while the compass turns
      const st = { trigger: "[data-why-head]", start: "top bottom", end: "bottom top", scrub: true };
      gsap.fromTo("[data-why-far]", { xPercent: -12 }, { xPercent: 6, ease: "none", scrollTrigger: st });
      gsap.fromTo("[data-why-well]", { xPercent: 14 }, { xPercent: -4, ease: "none", scrollTrigger: st });
      gsap.fromTo("[data-compass]", { rotate: -120 }, { rotate: 40, ease: "none", scrollTrigger: st });
      gsap.to("[data-needle]", { rotate: 8, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: -1, transformOrigin: "50% 50%" });

      // Bento tiles rise in, then tilt toward the pointer
      gsap.from("[data-tile]", {
        y: 90,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: "[data-bento]", start: "top 82%" },
      });
      if (window.matchMedia("(pointer: fine)").matches) {
        gsap.utils.toArray<HTMLElement>("[data-tile]").forEach((tile) => {
          const rx = gsap.quickTo(tile, "rotateX", { duration: 0.6, ease: "power3.out" });
          const ry = gsap.quickTo(tile, "rotateY", { duration: 0.6, ease: "power3.out" });
          tile.addEventListener("pointermove", (e) => {
            const r = tile.getBoundingClientRect();
            ry(((e.clientX - r.left) / r.width - 0.5) * 8);
            rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
          });
          tile.addEventListener("pointerleave", () => {
            rx(0);
            ry(0);
          });
        });
      }

      // Review rows loop forever and speed up with scroll velocity.
      // Each row holds its cards four times; shifting by 50% loops seamlessly.
      const rows = gsap.utils.toArray<HTMLElement>("[data-marquee]").map((row, i) =>
        gsap.fromTo(
          row,
          { xPercent: i % 2 ? -50 : 0 },
          { xPercent: i % 2 ? 0 : -50, ease: "none", duration: 50, repeat: -1 },
        ),
      );
      const boost = { v: 1 };
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          boost.v = Math.min(6, 1 + Math.abs(self.getVelocity()) / 300);
          rows.forEach((r) => r.timeScale(boost.v));
          gsap.to(boost, {
            v: 1,
            duration: 1.2,
            ease: "power2.out",
            overwrite: true,
            onUpdate: () => rows.forEach((r) => r.timeScale(boost.v)),
          });
        },
      });
    },
    { scope: root },
  );

  const [leaders, batches, trace, local] = features;
  const half = Math.ceil(testimonials.length / 2);
  const rowsData = [testimonials.slice(0, half), testimonials.slice(half)];
  const cardTones = ["bg-forest text-sand", "bg-ember text-bone", "bg-moss text-sand"];

  return (
    <section ref={root} className="relative overflow-hidden bg-bone py-24 text-forest md:py-36">
      {/* Headline */}
      <div data-why-head className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex items-center gap-6 md:gap-10">
          <div className="min-w-0 flex-1">
            <p
              data-why-far
              className="whitespace-nowrap font-display text-[17vw] font-bold uppercase leading-[0.85] text-transparent [-webkit-text-stroke:2px_#0c0a09] md:text-[10vw]"
            >
              Wander far.
            </p>
            <p data-why-well className="-mt-[2vw] whitespace-nowrap text-right font-brush text-[14vw] leading-none text-ember md:text-[8vw]">
              Wander well.
            </p>
          </div>
          <Compass />
        </div>
        <p className="mt-8 max-w-md text-base leading-relaxed text-forest/70 md:ml-auto md:text-right">
          The mountains have been here for sixty million years. We try to leave them the way we found them.
        </p>
      </div>

      {/* Bento */}
      <div
        data-bento
        className="mx-auto mt-14 grid max-w-7xl auto-rows-[minmax(220px,auto)] gap-4 px-5 [perspective:1400px] md:mt-20 md:grid-cols-4 md:px-8"
      >
        <PhotoTile photo={photos.trekker} className="md:col-span-2 md:row-span-2" index="01" title={leaders.title} body={leaders.body} />

        <Tile className="bg-ember text-bone" index="02" title={batches.title} body={batches.body}>
          <svg viewBox="0 0 48 48" className="size-12 fill-bone/90" aria-hidden>
            {icons.group}
          </svg>
        </Tile>

        <Tile className="bg-forest text-sand" index="03" title={trace.title} body={trace.body}>
          <div className="flex items-end gap-3">
            <span className="font-display text-7xl font-bold leading-none text-ember">0</span>
            <span className="pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-sand/60">plastic left behind</span>
            <svg viewBox="0 0 48 48" className="ml-auto size-10 fill-sun/80" aria-hidden>
              {icons.leaf}
            </svg>
          </div>
        </Tile>

        <PhotoTile photo={photos.hills} className="md:col-span-2" index="04" title={local.title} body={local.body} />
      </div>

      {/* Reviews */}
      <div className="mt-24 md:mt-32">
        <div className="mx-auto mb-8 flex max-w-7xl items-end justify-between px-5 md:px-8">
          <h3 className="font-display text-3xl font-semibold uppercase md:text-5xl">
            Heard on the <span className="font-brush normal-case text-ember">trail</span>
          </h3>
        </div>
        <div className="space-y-5" aria-label="What trekkers say">
          {rowsData.map((row, r) => (
            <div key={r} className="flex overflow-hidden py-3">
              <div data-marquee className="flex shrink-0 gap-5 pr-5">
                {[...row, ...row, ...row, ...row].map((t, i) => (
                  <figure
                    key={i}
                    aria-hidden={i >= row.length}
                    className={`relative w-[80vw] shrink-0 overflow-hidden rounded-[28px] p-7 sm:w-[440px] ${cardTones[(i + r) % 3]} ${
                      i % 2 ? "rotate-1" : "-rotate-1"
                    }`}
                  >
                    <span className="pointer-events-none absolute -right-2 -top-8 font-brush text-[9rem] leading-none opacity-15">“</span>
                    <blockquote className="relative font-display text-xl leading-snug md:text-2xl">{t.quote}</blockquote>
                    <figcaption className="relative mt-6 flex items-center gap-3 text-sm">
                      <span className="grid size-9 place-items-center rounded-full bg-bone/90 font-semibold text-forest">
                        {t.name[0]}
                      </span>
                      <span>
                        <span className="font-semibold">{t.name}</span>
                        <span className="opacity-70"> · {t.trek}</span>
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tile({
  className,
  index,
  title,
  body,
  children,
}: {
  className: string;
  index: string;
  title: string;
  body: string;
  children?: ReactNode;
}) {
  return (
    <div data-tile className={`flex flex-col justify-between gap-8 rounded-[28px] p-7 will-change-transform ${className}`}>
      <div className="flex items-start justify-between">
        <span className="font-display text-sm tracking-[0.2em] opacity-60">{index}</span>
      </div>
      {children}
      <div>
        <h3 className="font-display text-3xl font-semibold uppercase">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed opacity-80">{body}</p>
      </div>
    </div>
  );
}

function PhotoTile({
  photo,
  className,
  index,
  title,
  body,
}: {
  photo: Photo;
  className: string;
  index: string;
  title: string;
  body: string;
}) {
  return (
    <div data-tile className={`group relative overflow-hidden rounded-[28px] bg-moss will-change-transform ${className}`}>
      <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-110">
        <PhotoImg photo={photo} width={960} sizes="(min-width: 768px) 50vw, 100vw" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
      <span className="absolute left-7 top-7 font-display text-sm tracking-[0.2em] text-bone/70">{index}</span>
      <div className="absolute inset-x-0 bottom-0 p-7 text-bone">
        <h3 className="font-display text-3xl font-semibold uppercase md:text-4xl">{title}</h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-sand/85">{body}</p>
      </div>
    </div>
  );
}

function Compass() {
  return (
    <svg data-compass viewBox="0 0 120 120" className="hidden size-36 shrink-0 md:block lg:size-48" aria-hidden>
      <circle cx="60" cy="60" r="56" fill="none" stroke="#0c0a09" strokeWidth="2" />
      <circle cx="60" cy="60" r="46" fill="none" stroke="#0c0a09" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="2 4" />
      {["N", "E", "S", "W"].map((d, i) => (
        <text
          key={d}
          x="60"
          y="20"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill={d === "N" ? "#ff6a13" : "#0c0a09"}
          transform={`rotate(${i * 90} 60 60)`}
          fontFamily="var(--font-oswald)"
        >
          {d}
        </text>
      ))}
      <g data-needle>
        <path d="M60 24 L68 60 L60 56 L52 60 Z" fill="#ff6a13" />
        <path d="M60 96 L68 60 L60 64 L52 60 Z" fill="#0c0a09" />
      </g>
      <circle cx="60" cy="60" r="4" fill="#fffaf3" stroke="#0c0a09" strokeWidth="2" />
    </svg>
  );
}
