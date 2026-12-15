// Placeholder content — replace dates, prices, numbers, people and quotes with your own.

import { galleries, photos, type Photo } from "./photos";

export type Difficulty = 1 | 2 | 3;
export const difficultyLabel = (d: Difficulty) => ["Easy", "Moderate", "Challenging"][d - 1];

export type Art = {
  id: string;
  seed: number;
  palette: { sky: [string, string]; sun: string; ridges: [string, string, string] };
  fort?: boolean;
};

// ---------------------------------------------------------------- destinations

export type DestinationKind = "Fort" | "Peak" | "Jungle" | "Waterfall";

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

export const destinations: Destination[] = [
  {
    slug: "kalsubai",
    name: "Kalsubai",
    marathi: "कळसूबाई",
    kind: "Peak",
    region: "Bhandardara · Akole",
    altitude: "1,646 m",
    base: "Bari village",
    bestSeason: "Oct – Feb",
    difficulty: 2,
    summary: "The highest point in Maharashtra, crowned by a tiny temple and a sea of clouds at dawn.",
    story: [
      "Kalsubai is the roof of Maharashtra. The climb from Bari village is steady and steep, with iron ladders and railings bolted onto the rock for the last few pitches.",
      "At the top sits a small shrine to Kalsubai devi. On a clear winter morning you can pick out Alang, Madan, Kulang, Ratangad and the Bhandardara lake from the summit.",
      "The peak sits inside the Kalsubai–Harishchandragad Wildlife Sanctuary, so we keep groups small and the trail spotless.",
    ],
    highlights: ["Highest summit in the state", "Iron ladder sections", "Sunrise above the clouds", "Views of the AMK range"],
    art: { id: "kalsubai", seed: 11, palette: pal.night },
    photo: photos.kalsubai,
    gallery: galleries.kalsubai,
  },
  {
    slug: "harishchandragad",
    name: "Harishchandragad",
    marathi: "हरिश्चंद्रगड",
    kind: "Fort",
    region: "Malshej · Akole",
    altitude: "1,424 m",
    base: "Pachnai village",
    bestSeason: "Oct – Feb",
    difficulty: 3,
    summary: "Home of Kokankada, a vast concave cliff that drops straight into the Konkan.",
    story: [
      "Harishchandragad is a plateau of temples, caves and cliffs. Its most famous feature is Kokankada, a curved wall of rock where clouds rise out of the valley at sunset.",
      "The centuries-old Harishchandreshwar temple is carved from the same basalt as the hill. Nearby, the Kedareshwar cave holds a large Shivling standing in cold, waist-deep water.",
      "We usually climb via Pachnai, camp on the plateau and walk to Taramati, the highest point, for sunrise.",
    ],
    highlights: ["Sunset at Kokankada", "Harishchandreshwar temple", "Kedareshwar cave", "Taramati summit"],
    art: { id: "harishchandragad", seed: 23, palette: pal.sunset, fort: true },
    photo: photos.harishchandragad,
    gallery: galleries.harishchandragad,
  },
  {
    slug: "sinhagad",
    name: "Sinhagad",
    marathi: "सिंहगड",
    kind: "Fort",
    region: "Pune",
    altitude: "1,312 m",
    base: "Atkarwadi",
    bestSeason: "All year",
    difficulty: 1,
    summary: "Pune's favourite fort, and the one Tanaji Malusare died recapturing.",
    story: [
      "Once called Kondhana, this fort was renamed Sinhagad, the lion's fort, after the battle of 1670, when Tanaji Malusare gave his life recapturing it for Swarajya.",
      "It's the trek we recommend to first-timers. The path from Atkarwadi is steady, the top is breezy, and the summit stalls sell kanda bhaji with matka dahi.",
    ],
    highlights: ["Tanaji Kada", "Kalyan Darwaja", "Sunrise over Khadakwasla", "Summit kanda bhaji"],
    art: { id: "sinhagad", seed: 77, palette: pal.dawn, fort: true },
    photo: photos.sinhagad,
    gallery: galleries.sinhagad,
  },
  {
    slug: "rajmachi",
    name: "Rajmachi",
    marathi: "राजमाची",
    kind: "Fort",
    region: "Lonavala · Maval",
    altitude: "826 m",
    base: "Udhewadi village",
    bestSeason: "Oct – Feb, late May for fireflies",
    difficulty: 1,
    summary: "Twin forts above the Bor Ghat, and our favourite place to camp near the city.",
    story: [
      "Rajmachi is really two forts, Shrivardhan and Manaranjan, joined by a saddle where the little village of Udhewadi sits.",
      "The forts once guarded the trade route through the Bor Ghat. These days we pitch our tents below them. In late May, before the rains, the forests around Rajmachi light up with fireflies.",
    ],
    highlights: ["Shrivardhan & Manaranjan", "Camping at Udhewadi", "Firefly season", "Kondane caves nearby"],
    art: { id: "rajmachi", seed: 37, palette: pal.dusk, fort: true },
    photo: photos.rajmachi,
    gallery: galleries.rajmachi,
  },
  {
    slug: "ratangad",
    name: "Ratangad",
    marathi: "रतनगड",
    kind: "Fort",
    region: "Bhandardara · Akole",
    altitude: "1,297 m",
    base: "Ratanwadi",
    bestSeason: "Jul – Feb",
    difficulty: 2,
    summary: "Ratangad means jewel fort. Its best-known sight is Nedhe, a natural window punched through the rock.",
    story: [
      "The trek starts at Ratanwadi, beside the beautifully carved Amruteshwar temple, and climbs through forest and along the Pravara river.",
      "At the top, Nedhe (the eye of the needle) is a natural rock tunnel that frames the valley below. On a clear day you can see Kalsubai and the Bhandardara reservoir.",
    ],
    highlights: ["Nedhe rock window", "Amruteshwar temple", "Pravara river crossing", "Ladders to the top"],
    art: { id: "ratangad", seed: 41, palette: pal.monsoon, fort: true },
    photo: photos.ratangad,
    gallery: galleries.ratangad,
  },
  {
    slug: "lohagad",
    name: "Lohagad",
    marathi: "लोहगड",
    kind: "Fort",
    region: "Lonavala · Maval",
    altitude: "1,033 m",
    base: "Malavli",
    bestSeason: "Jun – Feb",
    difficulty: 1,
    summary: "The iron fort, with the scorpion-tail ridge of Vinchu Kata and its twin, Visapur.",
    story: [
      "Lohagad, the iron fort, rises above Malavli with four great gates on the way up. Its long, narrow spur, Vinchu Kata, looks just like a scorpion's tail from above.",
      "Across the saddle lies Visapur, a larger, wilder plateau. Doing both in a day is one of our favourite easy-but-long Sundays.",
    ],
    highlights: ["Vinchu Kata ridge", "Four great gates", "Twin fort Visapur", "Bhaja caves on the way"],
    art: { id: "lohagad", seed: 53, palette: pal.mist, fort: true },
    photo: photos.lohagad,
    gallery: galleries.lohagad,
  },
  {
    slug: "torna",
    name: "Torna",
    marathi: "तोरणा",
    kind: "Fort",
    region: "Velhe · Pune",
    altitude: "1,403 m",
    base: "Velhe",
    bestSeason: "Oct – Feb",
    difficulty: 2,
    summary: "The first fort of Swarajya, with two long spurs and views across to Rajgad.",
    story: [
      "Torna was the first fort a young Shivaji Maharaj captured. He renamed it Prachandagad, the mighty fort.",
      "The climb from Velhe is steep, with Rajgad in view for most of the way. On top, the Menghai temple, Budhla Machi and the knife-edge Zunjar Machi make for a full day of exploring.",
    ],
    highlights: ["First fort of Swarajya", "Zunjar Machi", "Budhla Machi", "Views of Rajgad"],
    art: { id: "torna", seed: 83, palette: pal.gold, fort: true },
    photo: photos.torna,
    gallery: galleries.torna,
  },
  {
    slug: "raigad",
    name: "Raigad",
    marathi: "रायगड",
    kind: "Fort",
    region: "Mahad · Raigad",
    altitude: "820 m",
    base: "Pachad",
    bestSeason: "Oct – Mar",
    difficulty: 2,
    summary: "Capital of Swarajya and site of Shivaji Maharaj's coronation in 1674.",
    story: [
      "Raigad was the capital of Swarajya. Shivaji Maharaj was crowned here in 1674, and the ruins of the royal court, the market street and the queens' quarters still stand on the summit.",
      "We take the old steps up from Chit Darwaja and spend the evening at Takmak Tok and Hirkani Buruj, where our guide tells the story behind each.",
    ],
    highlights: ["Coronation site", "Takmak Tok", "Hirkani Buruj", "Jagdishwar temple"],
    art: { id: "raigad", seed: 67, palette: pal.gold, fort: true },
    photo: photos.raigad,
    gallery: galleries.raigad,
  },
  {
    slug: "andharban",
    name: "Andharban",
    marathi: "अंधारबन",
    kind: "Jungle",
    region: "Tamhini · Pune",
    base: "Pimpri village",
    bestSeason: "Jun – Sep",
    difficulty: 2,
    summary: "The dark forest: a monsoon ridge walk under a canopy so thick it dims the daylight.",
    story: [
      "Andharban means dark forest, and in the monsoon it lives up to its name. The trail runs along the edge of the Sahyadri, with the Kundalika valley falling away beside you.",
      "Expect waterfalls at every turn, streams to wade, and mist rolling over the ridge. It is a long walk, mostly downhill, ending near the Konkan.",
    ],
    highlights: ["Dense evergreen canopy", "Monsoon waterfalls", "Kundalika valley views", "Stream crossings"],
    art: { id: "andharban", seed: 101, palette: pal.jungle },
    photo: photos.andharban,
    gallery: galleries.andharban,
  },
  {
    slug: "devkund",
    name: "Devkund",
    marathi: "देवकुंड",
    kind: "Waterfall",
    region: "Bhira · Raigad",
    base: "Bhira",
    bestSeason: "Oct – Jan",
    difficulty: 1,
    summary: "The pool of the gods, a plunge pool at the head of the Kundalika river.",
    story: [
      "Devkund is a waterfall dropping into a clear, deep pool where the Kundalika river begins. The walk from Bhira passes through forest, farmland and streams.",
      "We visit after the monsoon, when the trail is safe and the water is still strong. Swimming is not allowed, so we watch from the edge.",
    ],
    highlights: ["Turquoise plunge pool", "Source of the Kundalika", "Forest walk from Bhira", "Easy for beginners"],
    art: { id: "devkund", seed: 113, palette: pal.water },
    photo: photos.devkund,
    gallery: galleries.devkund,
  },
];

export const getDestination = (slug: string) => destinations.find((d) => d.slug === slug);

// ---------------------------------------------------------------- trips

export type TripType = "Day trek" | "Night trek" | "Weekend";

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

const dayIncludes = ["Travel from Pune & Mumbai", "Breakfast and local lunch", "Certified trek leaders", "First-aid kit", "Entry fees"];
const campIncludes = ["Travel from Pune & Mumbai", "Tents and sleeping mats", "Dinner, breakfast and lunch", "Certified trek leaders", "First-aid kit", "Entry & camping fees"];
const dayCarry = ["2–3 litres of water", "Trekking shoes with good grip", "Light snacks", "Cap and sunscreen", "Poncho or windcheater", "ID card"];
const campCarry = [...dayCarry, "Warm layer for the night", "Headtorch", "Small towel & toiletries"];

export const trips: Trip[] = [
  {
    slug: "kalsubai-night-trek",
    title: "Kalsubai Night Trek",
    destination: "kalsubai",
    tagline: "Night climb to the roof of Maharashtra",
    date: "19–20 Dec",
    start: "2026-12-19",
    type: "Night trek",
    duration: "Overnight",
    distance: "≈ 12 km",
    difficulty: 2,
    price: 1499,
    seatsLeft: 9,
    pickup: ["Pune: Shivajinagar, 9:30 pm", "Mumbai: Dadar, 9:00 pm"],
    itinerary: [
      { time: "Sat · 9:30 pm", title: "Depart from the city", body: "Board the bus, meet the group and catch some sleep on the way to Bari." },
      { time: "Sun · 1:30 am", title: "Start the climb", body: "Safety briefing, headtorches on, and a slow, steady climb under the stars." },
      { time: "Sun · 6:15 am", title: "Sunrise at the summit", body: "Watch the sun rise over a sea of clouds from the highest point in Maharashtra." },
      { time: "Sun · 11:00 am", title: "Descend & breakfast", body: "Back at Bari for a hot village breakfast before the ride home." },
    ],
    includes: dayIncludes,
    carry: [...dayCarry, "Headtorch with spare batteries", "Warm layer for the summit"],
  },
  {
    slug: "harishchandragad-kokankada",
    title: "Harishchandragad & Kokankada",
    destination: "harishchandragad",
    tagline: "Sunset at the great cliff, sunrise on Taramati",
    date: "26–27 Dec",
    start: "2026-12-26",
    type: "Weekend",
    duration: "2 days · camping",
    distance: "≈ 14 km",
    difficulty: 3,
    price: 2299,
    seatsLeft: 6,
    pickup: ["Pune: Shivajinagar, 5:30 am", "Mumbai: Dadar, 5:00 am"],
    itinerary: [
      { time: "Day 1 · Morning", title: "Drive to Pachnai", body: "Breakfast on the way and a briefing at the base village." },
      { time: "Day 1 · Afternoon", title: "Climb to the plateau", body: "A 3–4 hour climb to the temple complex and the Kedareshwar cave." },
      { time: "Day 1 · Evening", title: "Sunset at Kokankada", body: "Sit on the edge of the great cliff as the sun drops into the Konkan. Dinner and camp under the stars." },
      { time: "Day 2 · Dawn", title: "Taramati sunrise", body: "Walk to the highest point for sunrise, then breakfast and descend." },
    ],
    includes: campIncludes,
    carry: campCarry,
  },
  {
    slug: "sinhagad-sunrise",
    title: "Sinhagad Sunrise",
    destination: "sinhagad",
    tagline: "The perfect first trek, before the city wakes up",
    date: "3 Jan",
    start: "2027-01-03",
    type: "Day trek",
    duration: "Half day",
    distance: "≈ 6 km",
    difficulty: 1,
    price: 799,
    seatsLeft: 18,
    pickup: ["Pune: Swargate, 4:45 am"],
    itinerary: [
      { time: "4:45 am", title: "Pickup in Pune", body: "Short drive to Atkarwadi at the base of the fort." },
      { time: "5:30 am", title: "Climb in the dark", body: "An easy, steady path. Perfect for first-timers." },
      { time: "6:45 am", title: "Sunrise from the top", body: "Watch the light spill over Khadakwasla, then explore Tanaji Kada." },
      { time: "8:30 am", title: "Kanda bhaji & dahi", body: "A summit breakfast, then down and back in the city by 11." },
    ],
    includes: ["Travel from Pune", "Summit breakfast", "Certified trek leaders", "First-aid kit"],
    carry: dayCarry,
  },
  {
    slug: "rajmachi-camping",
    title: "Rajmachi Camping",
    destination: "rajmachi",
    tagline: "Twin forts and a sky full of stars",
    date: "9–10 Jan",
    start: "2027-01-09",
    type: "Weekend",
    duration: "2 days · camping",
    distance: "≈ 10 km",
    difficulty: 1,
    price: 1899,
    seatsLeft: 12,
    pickup: ["Pune: Shivajinagar, 1:00 pm", "Mumbai: Dadar, 1:30 pm"],
    itinerary: [
      { time: "Day 1 · Afternoon", title: "Climb from Kondivade", body: "Pass the ancient Kondane caves and climb through forest to Udhewadi." },
      { time: "Day 1 · Evening", title: "Camp & stargazing", body: "Bonfire, home-cooked dinner and a guided look at the winter sky." },
      { time: "Day 2 · Morning", title: "Explore both forts", body: "Sunrise from Shrivardhan, then wander across to Manaranjan." },
      { time: "Day 2 · Afternoon", title: "Descend", body: "Lunch in the village and head back down to the bus." },
    ],
    includes: campIncludes,
    carry: campCarry,
  },
  {
    slug: "ratangad-nedhe",
    title: "Ratangad via Nedhe",
    destination: "ratangad",
    tagline: "Through the eye of the needle",
    date: "17 Jan",
    start: "2027-01-17",
    type: "Day trek",
    duration: "1 day",
    distance: "≈ 9 km",
    difficulty: 2,
    price: 1399,
    seatsLeft: 14,
    pickup: ["Pune: Shivajinagar, 4:00 am", "Mumbai: Dadar, 4:00 am"],
    itinerary: [
      { time: "8:30 am", title: "Ratanwadi", body: "Breakfast and a visit to the Amruteshwar temple." },
      { time: "9:30 am", title: "Forest climb", body: "Cross the Pravara and climb through the forest to the ladders." },
      { time: "12:30 pm", title: "Nedhe", body: "Lunch at the top and photos through the natural rock window." },
      { time: "4:00 pm", title: "Return", body: "Descend to Ratanwadi and head home." },
    ],
    includes: dayIncludes,
    carry: dayCarry,
  },
  {
    slug: "lohagad-visapur",
    title: "Lohagad & Visapur",
    destination: "lohagad",
    tagline: "Two forts in one long Sunday",
    date: "24 Jan",
    start: "2027-01-24",
    type: "Day trek",
    duration: "1 day",
    distance: "≈ 11 km",
    difficulty: 1,
    price: 999,
    seatsLeft: 20,
    pickup: ["Pune: Shivajinagar, 6:00 am", "Mumbai: Dadar, 5:30 am"],
    itinerary: [
      { time: "8:00 am", title: "Start at Malavli", body: "Breakfast, then walk past the Bhaja caves turn-off towards the fort." },
      { time: "10:00 am", title: "Lohagad", body: "Climb through four gates and walk out on Vinchu Kata." },
      { time: "1:00 pm", title: "Visapur", body: "Lunch on the saddle, then explore the wide plateau of Visapur." },
      { time: "5:00 pm", title: "Back to Malavli", body: "Descend and head home." },
    ],
    includes: dayIncludes,
    carry: dayCarry,
  },
  {
    slug: "torna-prachandagad",
    title: "Torna (Prachandagad)",
    destination: "torna",
    tagline: "The first fort of Swarajya",
    date: "31 Jan",
    start: "2027-01-31",
    type: "Day trek",
    duration: "1 day",
    distance: "≈ 10 km",
    difficulty: 2,
    price: 1199,
    seatsLeft: 15,
    pickup: ["Pune: Swargate, 5:30 am"],
    itinerary: [
      { time: "7:30 am", title: "Velhe", body: "Breakfast at the base and a briefing on the history of the fort." },
      { time: "8:30 am", title: "Steep climb", body: "A steady climb with a few rocky patches and big views of Rajgad." },
      { time: "11:30 am", title: "Explore the top", body: "Menghai temple, Budhla Machi and the edge of Zunjar Machi." },
      { time: "3:30 pm", title: "Return", body: "Descend to Velhe for a late lunch and the ride home." },
    ],
    includes: dayIncludes,
    carry: dayCarry,
  },
  {
    slug: "raigad-heritage",
    title: "Raigad Heritage Trek",
    destination: "raigad",
    tagline: "Walk the capital of Swarajya",
    date: "6–7 Feb",
    start: "2027-02-06",
    type: "Weekend",
    duration: "2 days · homestay",
    distance: "≈ 12 km",
    difficulty: 2,
    price: 2499,
    seatsLeft: 10,
    pickup: ["Pune: Shivajinagar, 6:00 am", "Mumbai: Dadar, 5:30 am"],
    itinerary: [
      { time: "Day 1 · Morning", title: "Drive to Pachad", body: "Breakfast on the way, then up the old steps from Chit Darwaja." },
      { time: "Day 1 · Afternoon", title: "The capital", body: "A guided walk through the royal court, market street and Jagdishwar temple." },
      { time: "Day 1 · Evening", title: "Takmak Tok sunset", body: "Stories at the edge of the cliff, then dinner and a homestay night." },
      { time: "Day 2 · Morning", title: "Hirkani Buruj & descent", body: "Sunrise at Hirkani Buruj, breakfast and a slow descent." },
    ],
    includes: ["Travel from Pune & Mumbai", "Homestay & all meals", "History guide", "Certified trek leaders", "First-aid kit"],
    carry: campCarry,
  },
  {
    slug: "andharban-monsoon",
    title: "Andharban Monsoon Walk",
    destination: "andharban",
    tagline: "Waterfalls, mist and the dark forest",
    date: "4 Jul",
    start: "2027-07-04",
    type: "Day trek",
    duration: "1 day",
    distance: "≈ 13 km",
    difficulty: 2,
    price: 1599,
    seatsLeft: 30,
    status: "soon",
    pickup: ["Pune: Chandni Chowk, 6:00 am", "Mumbai: Dadar, 5:00 am"],
    itinerary: [
      { time: "8:30 am", title: "Pimpri village", body: "Breakfast and a monsoon safety briefing." },
      { time: "9:30 am", title: "Into the forest", body: "Walk the ridge with the Kundalika valley on one side and waterfalls on the other." },
      { time: "1:00 pm", title: "Lunch in the jungle", body: "Packed lunch beside a stream." },
      { time: "4:00 pm", title: "Exit at Hirdi", body: "Descend towards the Konkan where the bus waits." },
    ],
    includes: dayIncludes,
    carry: [...dayCarry, "Extra pair of socks", "Dry bag for your phone"],
  },
];

export const getTrip = (slug: string) => trips.find((t) => t.slug === slug);
export const tripsFor = (destinationSlug: string) => trips.filter((t) => t.destination === destinationSlug);
export const formatPrice = (n: number) => `₹${n.toLocaleString("en-IN")}`;

// ---------------------------------------------------------------- home & about

export const stats = [
  { value: 320, suffix: "+", label: "Treks led" },
  { value: 14000, suffix: "+", label: "Wanderers joined" },
  { value: 85, suffix: "", label: "Forts & peaks" },
  { value: 0, suffix: "", label: "Plastic left behind" },
];

export const steps = [
  {
    title: "Pick your trail",
    body: "Browse upcoming treks, choose your pace and book a seat in a minute. Every trek lists difficulty, distance and what to pack.",
  },
  {
    title: "Meet at the base",
    body: "Early-morning pickups from the city, cutting chai at the base village and a quick safety briefing from your trek leaders.",
  },
  {
    title: "Climb together",
    body: "Certified leaders up front, a sweeper at the back, first-aid in every bag. Nobody is rushed, nobody is left behind.",
  },
  {
    title: "Summit & stories",
    body: "Sunrise over the Sahyadris, a home-cooked meal with locals, and a group full of new friends on the ride back.",
  },
];

export const seasons = [
  {
    key: "monsoon",
    photo: photos.monsoon,
    name: "Monsoon",
    marathi: "पावसाळा",
    months: "June–September",
    bg: "#1f4a37",
    body: "Ridges turn emerald, a thousand waterfalls switch on, and clouds roll through the valleys at eye level. Our favourite time to wander.",
    treks: ["Andharban jungle trail", "Devkund waterfall", "Naneghat"],
  },
  {
    key: "winter",
    photo: photos.cliffs,
    name: "Winter",
    marathi: "हिवाळा",
    months: "October–February",
    bg: "#7a4a1d",
    body: "Golden grasslands, crisp air and the clearest views of the year. Perfect for long fort traverses and camping on the plateau.",
    treks: ["Harishchandragad", "Raigad", "Rajmachi"],
  },
  {
    key: "summer",
    photo: photos.kalsubai,
    name: "Summer nights",
    marathi: "उन्हाळा",
    months: "March–May",
    bg: "#151a35",
    body: "We trek by moonlight and sleep under the stars. Late May brings the fireflies, lighting entire forests before the first rain.",
    treks: ["Kalsubai night trek", "Firefly camp", "Sinhagad sunrise"],
  },
];

export const features = [
  { title: "Certified leaders", body: "Every batch is led by trained trek leaders with wilderness first-aid." },
  { title: "Small batches", body: "We cap groups so trails stay quiet and everyone gets looked after." },
  { title: "Leave no trace", body: "We carry back every wrapper, and usually a bag of someone else's." },
  { title: "Local first", body: "Meals, stays and guides come from the villages at the base of each fort." },
];

export const testimonials = [
  { quote: "My first ever trek and I felt safe the entire time. Already booked the next one.", name: "Sneha", trek: "Lohagad" },
  { quote: "Watching the sunset from Kokankada with this group was unreal.", name: "Rohan", trek: "Harishchandragad" },
  { quote: "The leaders know every stone of these forts and every story behind them.", name: "Aditi", trek: "Raigad" },
  { quote: "Came alone, left with twenty friends and a sunburn.", name: "Kunal", trek: "Rajmachi" },
  { quote: "Night trek to Kalsubai was the hardest and best thing I did this year.", name: "Prachi", trek: "Kalsubai" },
  { quote: "Super organised, great food at the base village, zero plastic on the trail.", name: "Omkar", trek: "Ratangad" },
];

export const milestones = [
  { year: "2018", title: "Twelve friends, one fort", body: "A monsoon Sunday on Lohagad with a borrowed tent and too much enthusiasm." },
  { year: "2019", title: "The first night trek", body: "Kalsubai under a full moon. We have been chasing that feeling ever since." },
  { year: "2021", title: "Leave no trace pledge", body: "Every trek now ends with a clean-up. Over two tonnes carried down so far." },
  { year: "2023", title: "Village partnerships", body: "Meals, homestays and local guides from the villages at the base of each fort." },
  { year: "2026", title: "A community of thousands", body: "Hundreds of treks later, we still cap every batch and still end each trek with a clean-up." },
];

export const team = [
  { name: "Aarav Deshmukh", role: "Founder & lead", note: "Has climbed Harishchandragad more times than he can count." },
  { name: "Gauri Patil", role: "Trek leader", note: "Wilderness first-aid trainer and our monsoon specialist." },
  { name: "Siddharth Kulkarni", role: "History guide", note: "Turns every ruined gate into a story you will remember." },
  { name: "Neha Jadhav", role: "Operations", note: "Makes sure the bus, the food and the weather all show up on time." },
];

export const values = [
  { title: "Walk slow", body: "Nobody is timing the climb. We stop for views, for chai, and for each other." },
  { title: "Respect the fort", body: "These are monuments and temples. We treat them that way." },
  { title: "Safety without fuss", body: "Trained leaders, a sweeper at the back and a clear plan for bad weather." },
  { title: "Give back", body: "We spend locally and bring every bit of trash back down." },
];

export const faqs = [
  { q: "I have never trekked before. Can I join?", a: "Yes. Start with a trek marked Easy, like Sinhagad or Lohagad. Our leaders set a pace everyone can manage." },
  { q: "How do I book a seat?", a: "Message us on WhatsApp with the trek name and number of people. We confirm with a small advance and send the details." },
  { q: "What if it rains or the trek is cancelled?", a: "If we cancel for weather or safety, you get a full refund or a seat on another trek. Our full policy is shared when you book." },
  { q: "Is it safe for women travelling solo?", a: "Yes. Many of our trekkers join solo, and every batch has women trek leaders." },
  { q: "Do you organise private or corporate treks?", a: "Yes. Tell us your group size and dates and we will design a trek around you." },
];
