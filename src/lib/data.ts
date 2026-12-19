// All of this content comes from public/content.json. Edit that file, not this one.
// This file only checks the content and turns photo names into photos.

import content from "../../public/content.json";
import { getPhoto, type Photo } from "./photos";

const fail = (message: string): never => {
  throw new Error(`content.json: ${message}`);
};
const oneOf = <T extends string | number>(value: unknown, allowed: readonly T[], where: string): T =>
  allowed.includes(value as T)
    ? (value as T)
    : fail(`${where} is ${JSON.stringify(value)}, but it must be one of: ${allowed.map((a) => JSON.stringify(a)).join(", ")}.`);

export type Difficulty = 1 | 2 | 3;
const DIFFICULTIES = [1, 2, 3] as const;
export const difficultyLabel = (d: Difficulty) => ["Easy", "Moderate", "Challenging"][d - 1];

export type Art = {
  id: string;
  seed: number;
  palette: { sky: [string, string]; sun: string; ridges: [string, string, string] };
  fort?: boolean;
};

// Colours for the drawn backgrounds; destinations pick one by name in content.json
const pal = {
  night: { sky: ["#141a33", "#3c3566"], sun: "#f3e9c6", ridges: ["#2b2c4f", "#1e2140", "#11142a"] },
  sunset: { sky: ["#e8743b", "#f4b860"], sun: "#fff1cf", ridges: ["#a4513a", "#6b3328", "#2f1714"] },
  dusk: { sky: ["#1b2d3a", "#4b6b7a"], sun: "#f4b860", ridges: ["#35505a", "#223a40", "#0f1f22"] },
  monsoon: { sky: ["#9fc2b0", "#e8e2c4"], sun: "#ffffff", ridges: ["#6f9c80", "#3f6b52", "#1c3427"] },
  mist: { sky: ["#c7d6d8", "#f1e8d6"], sun: "#f4b860", ridges: ["#8aa39b", "#5a7a6e", "#2b4a3e"] },
  gold: { sky: ["#f4b860", "#f7d9a0"], sun: "#e8743b", ridges: ["#c08a4a", "#7d5530", "#3a2716"] },
  dawn: { sky: ["#f3c6a5", "#fbe6cf"], sun: "#e8743b", ridges: ["#b4867a", "#7a5560", "#3c2a35"] },
  jungle: { sky: ["#7fa88a", "#d4e2c3"], sun: "#f1e8d6", ridges: ["#3f7354", "#24513a", "#0f2a1d"] },
  water: { sky: ["#a9cbd1", "#e4efe8"], sun: "#ffffff", ridges: ["#5f9499", "#356a6f", "#163a3d"] },
} satisfies Record<string, Art["palette"]>;
const PALETTES = Object.keys(pal) as (keyof typeof pal)[];

// ---------------------------------------------------------------- destinations

export type DestinationKind = "Fort" | "Peak" | "Jungle" | "Waterfall";
const KINDS = ["Fort", "Peak", "Jungle", "Waterfall"] as const;

export type Destination = {
  slug: string;
  name: string;
  marathi: string;
  kind: DestinationKind;
  region: string;
  altitude?: string;
  base: string;
  bestSeason: string;
  difficulty: Difficulty;
  summary: string;
  story: string[];
  highlights: string[];
  art: Art;
  photo: Photo;
  gallery: Photo[];
};

export const destinations: Destination[] = content.destinations.map((d) => {
  const where = `destination "${d.slug}"`;
  const art = d.art as { seed: number; palette: string; fort?: boolean };
  return {
    slug: d.slug,
    name: d.name,
    marathi: d.marathi,
    kind: oneOf(d.kind, KINDS, `${where} "kind"`),
    region: d.region,
    altitude: "altitude" in d ? (d.altitude as string) : undefined,
    base: d.base,
    bestSeason: d.bestSeason,
    difficulty: oneOf(d.difficulty, DIFFICULTIES, `${where} "difficulty"`),
    summary: d.summary,
    story: d.story,
    highlights: d.highlights,
    art: {
      id: d.slug,
      seed: art.seed,
      palette: pal[oneOf(art.palette, PALETTES, `${where} art "palette"`)] as Art["palette"],
      fort: Boolean(art.fort),
    },
    photo: getPhoto(d.photo, where),
    gallery: d.gallery.map((name) => getPhoto(name, `${where} gallery`)),
  };
});

export const getDestination = (slug: string) => destinations.find((d) => d.slug === slug);

// ---------------------------------------------------------------- trips

export type TripType = "Day trek" | "Night trek" | "Weekend";
const TRIP_TYPES = ["Day trek", "Night trek", "Weekend"] as const;

export type Trip = {
  slug: string;
  title: string;
  destination: string;
  tagline: string;
  date: string;
  start: string; // ISO date for sorting and month filters
  type: TripType;
  duration: string;
  distance: string;
  difficulty: Difficulty;
  price: number;
  seatsLeft: number;
  status?: "open" | "soon";
  pickup: string[];
  itinerary: { time: string; title: string; body: string }[];
  includes: string[];
  carry: string[];
};

export const trips: Trip[] = content.trips.map((t) => {
  const where = `trip "${t.slug}"`;
  if (!getDestination(t.destination)) fail(`${where} has destination "${t.destination}", but no destination has that slug.`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(t.start)) fail(`${where} "start" must be a date written as YYYY-MM-DD, like 2027-01-17.`);
  const status = "status" in t ? oneOf(t.status, ["open", "soon"] as const, `${where} "status"`) : undefined;
  return {
    ...t,
    type: oneOf(t.type, TRIP_TYPES, `${where} "type"`),
    difficulty: oneOf(t.difficulty, DIFFICULTIES, `${where} "difficulty"`),
    status,
  };
});

export const getTrip = (slug: string) => trips.find((t) => t.slug === slug);
export const tripsFor = (destinationSlug: string) => trips.filter((t) => t.destination === destinationSlug);
export const formatPrice = (n: number) => `₹${n.toLocaleString("en-IN")}`;

// ---------------------------------------------------------------- home & about

export const stats = content.home.stats;
export const steps = content.home.steps;
export const seasons = content.home.seasons.map((s) => ({ ...s, photo: getPhoto(s.photo, `season "${s.name}"`) }));
export const features = content.home.features;
export const testimonials = content.home.testimonials;

export const milestones = content.about.milestones;
export const team = content.about.team;
export const values = content.about.values;

export const faqs = content.faqs;
