"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { site, whatsappLink } from "@/lib/site";

const links = [
  { href: "/trips", label: "Trips" },
  { href: "/destinations", label: "Destinations" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  return (
    <Suspense fallback={<NavBar pathname={null} />}>
      <NavWithPath />
    </Suspense>
  );
}

function NavWithPath() {
  const pathname = usePathname();
  return <NavBar pathname={pathname} />;
}

function NavBar({ pathname }: { pathname: string | null }) {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Recalculate scroll positions after every navigation
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useGSAP(
    () => {
      gsap.to("[data-progress]", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });

      ScrollTrigger.create({
        start: 80,
        end: "max",
        onToggle: (self) => setScrolled(self.isActive),
      });

      if (prefersReducedMotion()) return;

      const show = gsap
        .from(root.current, { yPercent: -110, duration: 0.45, ease: "power3.out", paused: true })
        .progress(1);

      ScrollTrigger.create({
        start: "top top-=200",
        end: "max",
        onUpdate: (self) => {
          const visible = self.direction === -1;
          if (visible) show.play();
          else show.reverse();
          setNavOffset(visible);
        },
        onLeaveBack: () => {
          show.play();
          setNavOffset(true);
        },
      });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      if (!open) return;
      gsap.from("[data-menu-item]", {
        yPercent: 100,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.06,
      });
    },
    { dependencies: [open], scope: root },
  );

  const isActive = (href: string) => pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <header ref={root} className="fixed inset-x-0 top-0 z-50">
      <div
        className={`absolute inset-0 -z-10 border-b transition-all duration-500 ${
          scrolled && !open ? "border-sand/10 bg-forest/80 backdrop-blur-lg" : "border-transparent"
        }`}
      />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-2.5 text-bone" aria-label="Bhatkanti Adventures home">
          <Logo className="size-12" priority />
          <span className="font-brush text-xl uppercase leading-none tracking-wide">
            Bhatkanti<span className="text-ember">.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-sand/15 bg-forest/40 px-2 py-1.5 backdrop-blur-md md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`rounded-full px-4 py-1.5 text-sm transition ${
                isActive(l.href) ? "bg-sand text-forest" : "text-sand/80 hover:bg-sand/10 hover:text-bone"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/trips"
            className="rounded-full bg-ember px-5 py-2.5 text-sm font-semibold text-bone transition hover:bg-sun hover:text-ink"
          >
            Join a trek
          </Link>
          <SocialLinks />
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="relative z-10 flex size-11 flex-col items-center justify-center gap-1.5 rounded-full border border-sand/20 bg-forest/50 backdrop-blur md:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span className={`h-px w-5 bg-bone transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`h-px w-5 bg-bone transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 -z-10 flex flex-col justify-end bg-forest px-6 pb-16 md:hidden">
          {[{ href: "/", label: "Home" }, ...links].map((l) => (
            <div key={l.href} className="overflow-hidden border-b border-sand/10">
              <Link
                data-menu-item
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block py-4 font-display text-4xl ${
                  (l.href === "/" ? pathname === "/" : isActive(l.href)) ? "text-ember" : "text-bone"
                }`}
              >
                {l.label}
              </Link>
            </div>
          ))}
          <SocialLinks className="mt-8" large />
        </div>
      )}

      <div data-progress className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-ember" />
    </header>
  );
}

// Lets sticky page elements (e.g. filter bars) sit just below the nav while it is shown.
function setNavOffset(visible: boolean) {
  document.documentElement.style.setProperty("--nav-h", visible ? "72px" : "0px");
}

/** Instagram and WhatsApp icon buttons. */
function SocialLinks({ className = "", large = false }: { className?: string; large?: boolean }) {
  const icon = large ? "size-9" : "size-7";
  const btn = "grid place-items-center p-1 text-bone transition duration-300 hover:-translate-y-0.5 hover:scale-110";
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <a
        href={site.instagram}
        target="_blank"
        rel="noreferrer"
        aria-label="Bhatkanti Adventures on Instagram"
        title="Instagram"
        className={`${btn} hover:text-[#e1306c]`}
      >
        <svg viewBox="0 0 24 24" className={icon} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <a
        href={whatsappLink("Namaskar! I would like to join a trek.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Bhatkanti Adventures on WhatsApp"
        title="WhatsApp"
        className={`${btn} hover:text-[#25d366]`}
      >
        <svg viewBox="0 0 24 24" className={icon} fill="currentColor" aria-hidden>
          <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.05a8.1 8.1 0 0 1-4.14-1.13l-.3-.18-3.07.89.9-2.99-.2-.31a8.13 8.13 0 1 1 6.81 3.72Zm4.46-6.08c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.53.06-.24-.12-1.03-.38-1.96-1.21-.72-.65-1.21-1.44-1.35-1.69-.14-.24-.02-.37.11-.49.11-.11.24-.28.36-.43.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.3-.22.24-.85.83-.85 2.03 0 1.2.87 2.36.99 2.52.12.16 1.71 2.61 4.15 3.66.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" />
        </svg>
      </a>
    </div>
  );
}

/** The Bhatkanti logo (compass and hiker on black), shown as a rounded tile. Size via className, e.g. "size-12". */
export function Logo({ className = "size-11", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-[22%] bg-black ${className}`}>
      <Image src="/brand/logo-512.webp" alt="" fill sizes="220px" priority={priority} className="object-cover" />
    </span>
  );
}
