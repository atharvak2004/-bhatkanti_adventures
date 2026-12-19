import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import TripsBrowser from "@/components/pages/TripsBrowser";

export const metadata: Metadata = pageMeta({
  title: "Upcoming Treks near Pune & Mumbai",
  description:
    "Book weekend treks, one-day treks, night treks and fort camping near Pune and Mumbai. Filter by month, difficulty and type, from easy beginner treks to monsoon trails.",
  path: "/trips",
  keywords: [
    "treks near pune",
    "treks near mumbai",
    "weekend treks near pune",
    "one day trek near pune",
    "night trek near pune",
    "night trek near mumbai",
    "monsoon treks near pune",
    "monsoon treks in maharashtra",
    "winter treks in maharashtra",
    "camping near pune",
    "easy treks for beginners near pune",
    "trek booking pune",
  ],
});

export default function TripsPage() {
  return <TripsBrowser />;
}
