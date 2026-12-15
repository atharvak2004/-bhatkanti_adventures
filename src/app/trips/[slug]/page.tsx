import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import TripDetail from "@/components/pages/TripDetail";
import { getDestination, getTrip, trips } from "@/lib/data";

export async function generateStaticParams() {
  return trips.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/trips/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const trip = getTrip(slug);
  if (!trip) return {};
  return { title: trip.title, description: `${trip.tagline}. ${trip.date} · ${trip.duration} · ${trip.distance}.` };
}

// params are read inside Suspense so the route's shell can be shared across links (instant navigation).
export default function TripPage({ params }: PageProps<"/trips/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-svh bg-forest" />}>
      <Trip params={params} />
    </Suspense>
  );
}

async function Trip({ params }: { params: PageProps<"/trips/[slug]">["params"] }) {
  const { slug } = await params;
  const trip = getTrip(slug);
  const dest = trip && getDestination(trip.destination);
  if (!trip || !dest) notFound();
  return <TripDetail key={trip.slug} trip={trip} dest={dest} />;
}
