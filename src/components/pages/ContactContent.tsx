"use client";

import { useRef, useState, type FormEvent } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useReveal } from "@/lib/useReveal";
import { faqs, trips } from "@/lib/data";
import { site, whatsappLink } from "@/lib/site";
import PageHero from "../PageHero";
import { SectionLabel } from "./TripDetail";
import { photos } from "@/lib/photos";

export default function ContactContent() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  useReveal(root);

  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      gsap.utils.toArray<HTMLElement>("[data-faq-body]").forEach((el, i) => {
        gsap.to(el, { height: open === i ? "auto" : 0, duration: reduce ? 0 : 0.5, ease: "power3.inOut" });
      });
      gsap.utils.toArray<HTMLElement>("[data-faq-icon]").forEach((el, i) => {
        gsap.to(el, { rotate: open === i ? 45 : 0, duration: reduce ? 0 : 0.4, ease: "power3.out" });
      });
    },
    { scope: root, dependencies: [open] },
  );

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      `Namaskar! I'm ${f.get("name")}.`,
      `Interested in: ${f.get("trip")}`,
      `Group size: ${f.get("size")}`,
      String(f.get("message") || "").trim(),
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener");
  };

  const channels = [
    { label: "WhatsApp", value: "Fastest reply", href: whatsappLink("Namaskar! I have a question about a trek.") },
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "Instagram", value: "Trek photos & updates", href: site.instagram },
  ];

  return (
    <main ref={root}>
      <PageHero
        eyebrow="Contact"
        title="Say namaskar"
        marathi="नमस्कार!"
        intro="Questions about a trek, a private group, or just which fort to start with? We usually reply within a few hours."
        photo={photos.monsoon}
      />

      <section className="bg-bone px-5 py-20 text-forest md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          <div>
            <SectionLabel>Reach us</SectionLabel>
            <ul data-stagger className="mt-8 border-t border-forest/15">
              {channels.map((c) => (
                <li key={c.label} className="border-b border-forest/15">
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 py-7"
                  >
                    <span>
                      <span className="block font-display text-4xl font-semibold transition-colors group-hover:text-ember md:text-5xl">
                        {c.label}
                      </span>
                      <span className="text-sm text-forest/60">{c.value}</span>
                    </span>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-forest/20 transition group-hover:-rotate-45 group-hover:border-ember group-hover:bg-ember group-hover:text-bone">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p data-reveal className="mt-8 max-w-md text-sm leading-relaxed text-forest/60">
              Based in Pune, trekking across the Sahyadris. Pickups from Pune and Mumbai for most trips.
            </p>
          </div>

          <form data-reveal onSubmit={submit} className="rounded-[32px] bg-forest p-7 text-sand md:p-10">
            <h2 className="font-display text-3xl text-bone md:text-4xl">Send an enquiry</h2>
            <p className="mt-2 text-sm text-sand/60">This opens WhatsApp with your message ready to send.</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <Field label="Your name">
                <input name="name" required autoComplete="name" className={inputCls} placeholder="Your name" />
              </Field>
              <Field label="Group size">
                <select name="size" className={inputCls} defaultValue="Just me">
                  {["Just me", "2–4", "5–10", "10+"].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </Field>
              <Field label="Interested in" wide>
                <select name="trip" className={inputCls} defaultValue={trips[0].title}>
                  {trips.map((t) => (
                    <option key={t.slug} value={`${t.title} (${t.date})`}>
                      {t.title} · {t.date}
                    </option>
                  ))}
                  <option>A private group trek</option>
                  <option>Something else</option>
                </select>
              </Field>
              <Field label="Message" wide>
                <textarea name="message" rows={4} className={`${inputCls} resize-none`} placeholder="Anything we should know?" />
              </Field>
            </div>
            <button
              type="submit"
              className="mt-8 w-full rounded-full bg-ember px-6 py-4 font-semibold text-bone transition hover:bg-sun hover:text-ink"
            >
              Continue on WhatsApp
            </button>
          </form>
        </div>
      </section>

      <section className="bg-sand px-5 py-24 text-forest md:px-8 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel>FAQ</SectionLabel>
            <h2 data-split className="mt-5 font-display text-5xl font-semibold md:text-6xl">
              Good questions
            </h2>
          </div>
          <ul data-stagger className="border-t border-forest/15 md:col-span-8">
            {faqs.map((f, i) => (
              <li key={f.q} className="border-b border-forest/15">
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-xl font-semibold md:text-2xl">{f.q}</span>
                  <span data-faq-icon className="grid size-9 shrink-0 place-items-center rounded-full bg-forest text-xl text-bone">
                    +
                  </span>
                </button>
                <div data-faq-body className="h-0 overflow-hidden">
                  <p className="max-w-2xl pb-6 leading-relaxed text-forest/70">{f.a}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

const inputCls =
  "w-full rounded-2xl border border-sand/15 bg-ink/40 px-4 py-3 text-bone placeholder:text-sand/35 outline-none transition focus:border-ember";

function Field({ label, wide = false, children }: { label: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <label className={`block ${wide ? "sm:col-span-2" : ""}`}>
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-sand/60">{label}</span>
      {children}
    </label>
  );
}
