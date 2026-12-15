import type { Metadata } from "next";
import AboutContent from "@/components/pages/AboutContent";

export const metadata: Metadata = {
  title: "About us",
  description: "The story, values and trek leaders behind Bhatkanti Adventures.",
};

export default function AboutPage() {
  return <AboutContent />;
}
