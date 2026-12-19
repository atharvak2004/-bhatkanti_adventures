import type { Metadata } from "next";
import { formatPrice, getDestination, type Destination, type Trip } from "./data";
import { photoUrl, type Photo } from "./photos";
import { site } from "./site";
import content from "../../public/content.json";

/** Search keywords for the site as a whole, from content.json ("seo.keywords"). */
export const siteKeywords: string[] = content.seo.keywords;

/** The search phrase each destination page is written for, from content.json ("seo.destinations"). */
const destinationSeo: Record<string, { title: string; keywords: string[] } | undefined> = content.seo.destinations;

type PageInput = {
  /** Shown in the browser tab and in search results; the site name is added after it. */
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: Photo;
};

/** Title, description, keywords, canonical URL and link-preview tags for one page. */
export function pageMeta({ title, description, path, keywords = [], image }: PageInput): Metadata {
  const fullTitle = `${title} · ${site.name}`;
  const images = image ? [{ url: photoUrl(image, 1280), alt: image.alt }] : undefined;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      url: path,
      title: fullTitle,
      description,
      images,
    },
    twitter: { card: images ? "summary_large_image" : "summary", title: fullTitle, description, images },
  };
}

export function destinationMeta(dest: Destination): Metadata {
  const seo = destinationSeo[dest.slug];
  const facts = [dest.region.replace(" · ", ", "), dest.altitude, `best ${dest.bestSeason}`].filter(Boolean).join(" · ");
  return pageMeta({
    title: seo?.title ?? `${dest.name} Trek`,
    description: `${dest.summary} ${facts}. Treks from Pune and Mumbai with Bhatkanti Adventures.`,
    path: `/destinations/${dest.slug}`,
    keywords: [
      ...(seo?.keywords ?? [`${dest.name.toLowerCase()} trek`]),
      `${dest.name.toLowerCase()} trek from pune`,
      `${dest.name.toLowerCase()} trek from mumbai`,
      dest.marathi,
    ],
    image: dest.photo,
  });
}

export function tripMeta(trip: Trip): Metadata {
  const dest = getDestination(trip.destination)!;
  const cities = ["Pune", "Mumbai"].filter((c) => trip.pickup.some((p) => p.startsWith(c)));
  const name = dest.name.toLowerCase();
  // Search phrases are "<place> trek ...", so make sure the word is in the title
  const label = /trek|walk/i.test(trip.title) ? trip.title : `${trip.title} Trek`;
  return pageMeta({
    title: `${label} from ${cities.join(" & ")} · ${formatPrice(trip.price)}`,
    description: `${trip.tagline}. ${trip.date}, ${trip.duration}, ${trip.distance}. ${formatPrice(
      trip.price,
    )} per person with pickups from ${cities.join(" and ")}. Book your seat with Bhatkanti Adventures.`,
    path: `/trips/${trip.slug}`,
    keywords: [
      trip.title.toLowerCase(),
      `${name} trek`,
      ...cities.map((c) => `${name} trek from ${c.toLowerCase()}`),
      `${name} trek price`,
      `${name} trek booking`,
    ],
    image: dest.photo,
  });
}
