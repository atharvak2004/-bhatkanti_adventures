import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-forest px-6 text-center">
      <p className="font-marathi text-4xl text-sun">वाट चुकली?</p>
      <h1 className="mt-4 font-display text-6xl font-semibold text-bone md:text-8xl">Lost on the trail</h1>
      <p className="mt-4 max-w-md text-sand/70">This path doesn&apos;t lead anywhere. Let&apos;s get you back to base camp.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-ember px-6 py-3 text-sm font-semibold text-bone">
          Back home
        </Link>
        <Link href="/trips" className="rounded-full border border-sand/30 px-6 py-3 text-sm font-semibold text-bone">
          See trips
        </Link>
      </div>
    </main>
  );
}
