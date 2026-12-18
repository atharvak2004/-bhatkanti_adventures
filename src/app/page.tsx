import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Treks from "@/components/Treks";
import Trail from "@/components/Trail";
import Seasons from "@/components/Seasons";
import Why from "@/components/Why";
import Join from "@/components/Join";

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
