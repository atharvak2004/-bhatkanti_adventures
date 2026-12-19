import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import AboutContent from "@/components/pages/AboutContent";

export const metadata: Metadata = pageMeta({
  title: "About Us: A Trekking Group in Pune",
  description:
    "Bhatkanti Adventures is a trekking group in Pune with certified trek leaders, small batches and treks across the Sahyadris for beginners and regulars.",
  path: "/about",
  keywords: ["trekking group in pune", "trekking group in mumbai", "bhatkanti adventures", "bhatkanti trekking group"],
});

export default function AboutPage() {
  return <AboutContent />;
}
