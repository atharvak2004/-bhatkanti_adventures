// /llms.txt: a plain-text summary of the site for AI assistants (format from llmstxt.org).
// Built from content.json, so it stays in step with the trips and destinations on the site.
import { destinations, difficultyLabel, faqs, formatPrice, getDestination, trips } from "@/lib/data";
import { site } from "@/lib/site";

export function GET() {
  const url = (path: string) => `${site.url}${path}`;
  const upcoming = trips.filter((t) => t.status !== "soon");
  const soon = trips.filter((t) => t.status === "soon");

  const tripLine = (t: (typeof trips)[number]) => {
    const d = getDestination(t.destination)!;
    const cities = ["Pune", "Mumbai"].filter((c) => t.pickup.some((p) => p.startsWith(c))).join(" and ");
    return `- [${t.title}](${url(`/trips/${t.slug}`)}): ${t.tagline}. ${t.date}, ${t.duration}, ${t.distance}, ${difficultyLabel(
      t.difficulty,
    )}. ${formatPrice(t.price)} per person, pickups from ${cities}. Destination: ${d.name}.`;
  };

  const text = `# ${site.name}

> ${site.name} is a trekking group based in Pune, India, running weekend treks, night treks, fort camping and monsoon trails in the Sahyadri mountains of Maharashtra, with pickups from Pune and Mumbai. Groups are small and led by certified trek leaders.

Bookings are made on WhatsApp (https://wa.me/${site.whatsapp}). Email: ${site.email}. Instagram: ${site.instagram}.

## Main pages

- [Home](${url("/")}): who we are and upcoming treks near Pune and Mumbai
- [Upcoming treks](${url("/trips")}): every trip with dates, prices, difficulty and pickups
- [Destinations](${url("/destinations")}): the Sahyadri forts, peaks, forests and waterfalls we trek to
- [About](${url("/about")}): our story, values and trek leaders
- [Contact and FAQ](${url("/contact")}): booking, private group treks and common questions

## Upcoming treks

${upcoming.map(tripLine).join("\n")}
${soon.length ? `\n## Bookings opening soon\n\n${soon.map(tripLine).join("\n")}\n` : ""}
## Destinations

${destinations
  .map(
    (d) =>
      `- [${d.name} (${d.marathi})](${url(`/destinations/${d.slug}`)}): ${d.summary} ${d.kind} in ${d.region.replace(" · ", ", ")}${
        d.altitude ? `, ${d.altitude}` : ""
      }. Best season ${d.bestSeason}. Difficulty ${difficultyLabel(d.difficulty)}.`,
  )
  .join("\n")}

## Frequently asked questions

${faqs.map((f) => `- ${f.q} ${f.a}`).join("\n")}

## Optional

- [Sitemap](${url("/sitemap.xml")})
- [Photo credits](${url("/credits")})
`;

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
