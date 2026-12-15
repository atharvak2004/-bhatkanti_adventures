import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import DestinationDetail from "@/components/pages/DestinationDetail";
import { destinations, getDestination } from "@/lib/data";

export async function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/destinations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const dest = getDestination(slug);
  if (!dest) return {};
  return { title: `${dest.name} (${dest.kind})`, description: dest.summary };
}

// params are read inside Suspense so the route's shell can be shared across links (instant navigation).
export default function DestinationPage({ params }: PageProps<"/destinations/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-svh bg-forest" />}>
      <Destination params={params} />
    </Suspense>
  );
}

async function Destination({ params }: { params: PageProps<"/destinations/[slug]">["params"] }) {
  const { slug } = await params;
  const dest = getDestination(slug);
  if (!dest) notFound();
  return <DestinationDetail key={dest.slug} dest={dest} />;
}
