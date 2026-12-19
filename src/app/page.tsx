import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Treks from "@/components/Treks";
import Trail from "@/components/Trail";
import Seasons from "@/components/Seasons";
import Why from "@/components/Why";
import Join from "@/components/Join";
import { pageMeta, siteKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Treks near Pune & Mumbai in the Sahyadris",
    description:
      "Weekend treks, night treks and fort camping near Pune and Mumbai. Bhatkanti Adventures is a Pune trekking group exploring the forts and peaks of the Sahyadris.",
    path: "/",
    keywords: siteKeywords,
  }),
  // The brand leads on the home page
  title: { absolute: "Bhatkanti Adventures · Treks near Pune & Mumbai in the Sahyadris" },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <Treks />
      <Trail />
      <Seasons />
      <Why />
      <Story />
      <Join />
    </main>
  );
}
