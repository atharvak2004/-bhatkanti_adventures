import type { MetadataRoute } from "next";
import { destinations, trips } from "@/lib/data";
import { site } from "@/lib/site";

// Every page on the site, built from content.json, so new trips and destinations are listed automatically.
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.url}${path}`;
  return [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    { url: url("/trips"), changeFrequency: "weekly", priority: 0.9 },
    { url: url("/destinations"), changeFrequency: "monthly", priority: 0.8 },
    ...trips.map((t) => ({ url: url(`/trips/${t.slug}`), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...destinations.map((d) => ({ url: url(`/destinations/${d.slug}`), changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: url("/about"), changeFrequency: "yearly", priority: 0.5 },
    { url: url("/contact"), changeFrequency: "yearly", priority: 0.5 },
    { url: url("/credits"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
