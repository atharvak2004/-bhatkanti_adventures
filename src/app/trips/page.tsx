import type { Metadata } from "next";
import TripsBrowser from "@/components/pages/TripsBrowser";

export const metadata: Metadata = {
  title: "Upcoming trips",
  description: "Night treks, fort camping, heritage walks and monsoon trails across the Sahyadris.",
};

export default function TripsPage() {
  return <TripsBrowser />;
}
