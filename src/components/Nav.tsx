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
  const menu = useRef<HTMLDivElement>(null);
  const showNav = useRef<gsap.core.Tween | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the menu whenever the route changes (including browser back/forward)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Recalculate scroll positions after every navigation
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  // While the menu is open: keep the bar visible, stop the page scrolling, close on Escape
  useEffect(() => {
    if (!open) return;
    showNav.current?.play();
    const html = document.documentElement;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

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
      showNav.current = show;

      ScrollTrigger.create({
        start: "top top-=200",
        end: "max",
        onUpdate: (self) => {
          const visible = self.direction === -1;
          if (visible) show.play();
          else show.reverse();
          setNavOffset(visible, root.current);
        },
        onLeaveBack: () => {
          show.play();
          setNavOffset(true, root.current);
        },
      });
      setNavOffset(true, root.current);
    },
    { scope: root },
  );

  // Menu opens as a circle growing out of the menu button, then the links slide up
  useGSAP(
    () => {
      const el = menu.current;
      if (!el) return;
      const btn = root.current?.querySelector<HTMLElement>("[data-menu-button]")?.getBoundingClientRect();
      const x = btn ? btn.left + btn.width / 2 : window.innerWidth - 40;
      const y = btn ? btn.top + btn.height / 2 : 40;
      const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      const reduce = prefersReducedMotion();

      if (open) {
        gsap.set(el, { visibility: "visible" });
        if (reduce) return;
        gsap
          .timeline()
          .fromTo(
            el,
            { clipPath: `circle(0px at ${x}px ${y}px)` },
            { clipPath: `circle(${r}px at ${x}px ${y}px)`, duration: 0.7, ease: "power3.inOut" },
          )
          .from(el.querySelectorAll("[data-menu-item]"), { yPercent: 110, duration: 0.6, stagger: 0.06, ease: "power3.out" }, 0.3)
          .from(el.querySelectorAll("[data-menu-fade]"), { y: 20, opacity: 0, duration: 0.5, stagger: 0.08 }, 0.5);
      } else {
        if (reduce || el.style.visibility !== "visible") {
          gsap.set(el, { visibility: "hidden" });
          return;
        }
        gsap.to(el, {
          clipPath: `circle(0px at ${x}px ${y}px)`,
          duration: 0.45,
          ease: "power3.in",
          onComplete: () => {
            gsap.set(el, { visibility: "hidden" });
          },
        });
      }
    },
    { dependencies: [open], scope: menu },
  );

  const isActive = (href: string) => pathname === href || pathname?.startsWith(`${href}/`);
  const menuLinks = [{ href: "/", label: "Home" }, ...links];

  return (
    <>
      <header ref={root} className="fixed inset-x-0 top-0 z-50">
        <div
          className={`absolute inset-0 -z-10 border-b transition-all duration-500 ${
            scrolled && !open ? "border-sand/10 bg-forest/85 backdrop-blur-lg" : "border-transparent"
          }`}
        />
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-5 lg:px-8 lg:py-4">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex min-w-0 items-center gap-2.5 text-bone"
            aria-label="Bhatkanti Adventures home"
          >
            <Logo className="size-11 lg:size-12" priority />
            <span className="truncate font-brush text-lg uppercase leading-none tracking-wide sm:text-xl">
              Bhatkanti<span className="text-ember">.</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-sand/15 bg-forest/40 px-2 py-1.5 backdrop-blur-md lg:flex">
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

          <div className="hidden items-center gap-4 lg:flex">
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
            data-menu-button
            onClick={() => setOpen((o) => !o)}
            className={`relative grid size-11 shrink-0 place-items-center rounded-full border transition-colors duration-300 lg:hidden ${
              open ? "border-ember bg-ember" : "border-sand/25 bg-forest/60 backdrop-blur"
            }`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-bone transition-transform duration-300 ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-0.5 rounded-full bg-bone transition-all duration-300 ${
                  open ? "w-5 -translate-y-[5px] -rotate-45" : "w-3.5"
                }`}
              />
            </span>
          </button>
        </div>

        <div data-progress className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-ember" />
      </header>

      {/* Phone/tablet menu. Lives outside the header: the header is transformed when it hides,
          which would otherwise shrink a fixed, full-screen child down to the header's own box. */}
      <div
        ref={menu}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!open}
        className="invisible fixed inset-0 z-40 flex flex-col overflow-y-auto bg-forest px-5 pb-8 pt-24 lg:hidden"
      >
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_50%_110%,rgba(255,106,19,0.3),transparent_70%)]" />

        <p data-menu-fade className="relative font-marathi text-base text-ember">
          स्वराज्याच्या वाटेवर, सह्याद्रीच्या कुशीत
        </p>

        <nav className="relative mt-6 flex-1" aria-label="Menu">
          <ul>
            {menuLinks.map((l, i) => {
              const active = l.href === "/" ? pathname === "/" : isActive(l.href);
              return (
                <li key={l.href} className="overflow-hidden border-b border-sand/10">
                  <Link
                    data-menu-item
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className="group flex items-baseline gap-4 py-4"
                  >
                    <span className="w-6 font-display text-xs tracking-[0.2em] text-sand/40">0{i + 1}</span>
                    <span
                      className={`font-display text-4xl font-semibold uppercase leading-none transition-colors sm:text-5xl ${
                        active ? "text-ember" : "text-bone group-hover:text-sun"
                      }`}
                    >
                      {l.label}
                    </span>
                    <span className="ml-auto text-xl text-sand/30 transition-transform group-hover:-rotate-45 group-hover:text-ember">
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div data-menu-fade className="relative mt-8 flex items-center justify-between gap-4">
          <Link
            href="/trips"
            onClick={() => setOpen(false)}
            className="flex-1 rounded-full bg-ember px-6 py-4 text-center font-semibold text-bone transition hover:bg-sun hover:text-ink"
          >
            Join a trek
          </Link>
          <SocialLinks large />
        </div>
        <p data-menu-fade className="relative mt-6 text-xs text-sand/50">
          {site.email}
        </p>
      </div>
    </>
  );
}

// Lets sticky page elements (e.g. filter bars) sit just below the nav while it is shown.
function setNavOffset(visible: boolean, header: HTMLElement | null) {
  const h = header?.offsetHeight ?? 72;
  document.documentElement.style.setProperty("--nav-h", visible ? `${h}px` : "0px");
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
