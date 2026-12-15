import type { Metadata } from "next";
import DestinationsIndex from "@/components/pages/DestinationsIndex";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Forts, peaks, forests and waterfalls of the Sahyadris that we trek to.",
};

export default function DestinationsPage() {
  return <DestinationsIndex />;
}
