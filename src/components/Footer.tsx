"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import Link from "next/link";
import { Logo } from "./Nav";
import { site, whatsappLink } from "@/lib/site";

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-footer-col]", {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 85%" },
      });
    },
    { scope: root },
  );

  return (
    <footer ref={root} className="relative overflow-hidden bg-forest pt-24 text-sand">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-4 md:px-8">
        <div data-footer-col className="md:col-span-2">
          <div className="flex items-center gap-4">
            <Logo className="size-24 md:size-28" />
            <span className="font-display text-2xl font-semibold text-bone">Bhatkanti Adventures</span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-sand/60">
            A trekking community for the forts, ridges and forests of the Sahyadris. Walk slow, look up, carry
            your trash back.
          </p>
        </div>
        <div data-footer-col>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ember">Explore</p>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              ["Upcoming trips", "/trips"],
              ["Destinations", "/destinations"],
              ["About us", "/about"],
              ["Contact & FAQ", "/contact"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-sand/80 transition hover:text-bone">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div data-footer-col>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ember">Say namaskar</p>
          <ul className="mt-5 space-y-3 text-sm text-sand/80">
            <li>
              <a href={`mailto:${site.email}`} className="transition hover:text-bone">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="noreferrer" className="transition hover:text-bone">
                Instagram
              </a>
            </li>
            <li>
              <a href={whatsappLink("Namaskar! I would like to join a trek.")} target="_blank" rel="noreferrer" className="transition hover:text-bone">
                WhatsApp community
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-20 border-t border-sand/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 py-6 text-xs text-sand/50 md:flex-row md:px-8">
          <p>© 2026 Bhatkanti Adventures. All trails reserved.</p>
          <p>
            Made with love for the Sahyadris ·{" "}
            <Link href="/credits" className="underline-offset-4 hover:text-bone hover:underline">
              Photo credits
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
