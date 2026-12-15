import type { Metadata } from "next";
import Link from "next/link";
import { allPhotos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Photo credits",
  description: "Credits for the photos used on this site.",
};

const commonsPage = (file: string) =>
  `https://commons.wikimedia.org/wiki/File:${file.split("/").pop()}`;

export default function CreditsPage() {
  const list = allPhotos();
  return (
    <main className="min-h-svh bg-forest px-5 pb-24 pt-36 text-sand md:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-ember">Credits</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-bone md:text-7xl">Photo credits</h1>
        <p className="mt-6 text-lg leading-relaxed text-sand/70">
          The photos on this site come from Wikimedia Commons and are used under their free licences. Thank you to
          the photographers below.
        </p>
        <ul className="mt-12 divide-y divide-sand/10 border-y border-sand/10">
          {list.map((p) => (
            <li key={p.file} className="flex flex-col gap-1 py-4 md:flex-row md:items-baseline md:justify-between">
              <span>{p.alt}</span>
              <a
                href={commonsPage(p.file)}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-sand/60 underline-offset-4 hover:text-sun hover:underline"
              >
                {p.credit}
              </a>
            </li>
          ))}
        </ul>
        <Link href="/" className="mt-12 inline-block font-semibold text-ember underline-offset-4 hover:underline">
          ← Back home
        </Link>
      </div>
    </main>
  );
}
