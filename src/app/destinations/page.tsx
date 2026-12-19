import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import DestinationsIndex from "@/components/pages/DestinationsIndex";

export const metadata: Metadata = pageMeta({
  title: "Sahyadri Treks: Forts & Peaks near Pune",
  description:
    "Kalsubai, Harishchandragad, Rajmachi, Sinhagad, Lohagad, Torna, Raigad and more: the Sahyadri forts, peaks, forests and waterfalls we trek to from Pune and Mumbai.",
  path: "/destinations",
  keywords: ["sahyadri treks", "forts near pune", "trekking in maharashtra", "sahyadri forts trek", "गडकिल्ले भटकंती"],
});

export default function DestinationsPage() {
  return <DestinationsIndex />;
}
