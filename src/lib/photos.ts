// Placeholder photos from Wikimedia Commons (free licences, credited on the page).
// To use your own: drop files in /public/photos and replace `file` with e.g. "/photos/raigad.jpg".

export type Photo = {
  /** Commons path ("a/ab/Name.jpg") or a local path starting with "/" */
  file: string;
  alt: string;
  credit?: string;
  /** Original pixel size, used for gallery aspect ratios */
  w?: number;
  h?: number;
};

/** Thumbnail widths Wikimedia serves */
export type PhotoWidth = 500 | 960 | 1280 | 1920;

/** URL for a photo at one of the thumbnail sizes Wikimedia serves. */
export function photoUrl(photo: Photo, width: PhotoWidth = 1280) {
  if (photo.file.startsWith("/")) return photo.file;
  // Wikimedia won't upscale: ask for the original file when it is smaller than the requested width
  if (photo.w && width >= photo.w) return `https://upload.wikimedia.org/wikipedia/commons/${photo.file}`;
  const name = photo.file.split("/").pop();
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${photo.file}/${width}px-${name}`;
}

export const photos = {
  kalsubai: { file: "0/05/Sunrise_from_Kalsubai_peak_2.jpg", alt: "Sunrise over the hills from Kalsubai peak", credit: "Ragz13 · CC BY-SA 4.0", w: 4640, h: 2610 },
  harishchandragad: { file: "7/72/Kokankada_%2833292964631%29.jpg", alt: "The Kokankada cliff at Harishchandragad", credit: "Dinesh Valke · CC BY-SA 2.0", w: 4576, h: 2576 },
  sinhagad: { file: "3/32/Sinhagad_Fort_%2855952%29.jpg", alt: "Green valleys seen from Sinhagad fort", credit: "Suraj Digrase · CC0", w: 4000, h: 2252 },
  rajmachi: { file: "7/7c/Rajmachi_fort_-_Pune_-Maharashtra_-DSC001.jpg", alt: "Rajmachi fort rising out of the monsoon mist", credit: "Nikhil Thokal · CC BY-SA 4.0", w: 4640, h: 2610 },
  ratangad: { file: "9/9b/Ratangad_fort_from_ratanwadi.jpg", alt: "Ratangad fort seen from Ratanwadi village", credit: "Ccmarathe · CC BY-SA 4.0", w: 3326, h: 1646 },
  lohagad: { file: "5/58/Lohagad_Fort_Vinchu_Kata_6.jpg", alt: "The Vinchu Kata ridge of Lohagad fort", credit: "Rangan Datta · CC BY-SA 4.0", w: 4922, h: 2732 },
  torna: { file: "6/67/Torna_Fort_Walls.JPG", alt: "Fort walls running along the ridge of Torna", credit: "Rhushiraj Patil · CC BY-SA 3.0", w: 4000, h: 3000 },
  raigad: { file: "9/93/Raigad_Fort-Rigad.JPG", alt: "Ruins and a lake on top of Raigad fort", credit: "Gbaadkar · CC BY-SA 3.0", w: 4320, h: 2432 },
  andharban: { file: "e/ee/Andharban_Trek.jpg", alt: "Trekkers in the mist at Andharban", credit: "Lokesh2343 · CC BY 4.0", w: 4096, h: 2304 },
  devkund: { file: "0/03/Devkund_waterfalls_%28cropped%29.jpg", alt: "Devkund waterfall pouring into its pool near Bhira", credit: "Kautuk1 · CC BY-SA 4.0", w: 2304, h: 2191 },
  // general
  trekker: { file: "e/ec/Lone_walk.jpg", alt: "A trekker walking a forest trail", credit: "Eeshankulkarni · CC BY-SA 4.0" },
  monsoon: { file: "7/71/Monsoon_Stream%2C_Rajmachi%2C_The_Sahyadri_Ranges.jpg", alt: "A monsoon stream near Rajmachi", credit: "Swayamjeet201 · CC BY-SA 4.0" },
  hills: { file: "a/aa/Verdant_Sahyadri_Hills.jpg", alt: "Green Sahyadri hills and a lake", credit: "Slizzygod · CC0" },
  valley: { file: "d/d4/Marvellous_Sahyadri.jpg", alt: "A lone peak across a Sahyadri lake", credit: "DreamTrekkers · CC BY-SA 4.0" },
  cliffs: { file: "f/f2/A_view_from_Kokankada_%2832578596794%29.jpg", alt: "Cliffs and ridges seen from Kokankada", credit: "Dinesh Valke · CC BY-SA 2.0", w: 4576, h: 2576 },
} satisfies Record<string, Photo>;

const g = (file: string, alt: string, credit: string, w: number, h: number): Photo => ({ file, alt, credit, w, h });

/** Gallery photos for each destination; the destination's main photo is shown first. */
export const galleries: Record<string, Photo[]> = {
  kalsubai: [
    photos.kalsubai,
    g("b/b6/Kalsubai_summit.jpg", "The temple and flags on the Kalsubai summit", "Rohit Gowaikar · CC BY-SA 2.0", 2048, 1282),
    g("f/f6/View_from_Kalsubai_peak.jpg", "Clouds below the ridge seen from Kalsubai", "Ragz13 · CC BY-SA 4.0", 4640, 2610),
    g("c/cc/Sunrise_from_Kalsubai_peak_1.jpg", "Morning cloud over the valleys from Kalsubai", "Ragz13 · CC BY-SA 4.0", 4640, 2610),
  ],
  harishchandragad: [
    photos.harishchandragad,
    g("c/c4/Trail_towards_Kokankada_%2832577897544%29.jpg", "The trail across the plateau towards Kokankada", "Dinesh Valke · CC BY-SA 2.0", 4576, 2576),
    g("5/5e/Kokankada_%2833038155200%29.jpg", "The sheer wall of Kokankada", "Dinesh Valke · CC BY-SA 2.0", 4576, 2576),
    photos.cliffs,
    g("c/ce/Kokankada_%2833038079420%29.jpg", "Grass on the edge of Kokankada above the valley", "Dinesh Valke · CC BY-SA 2.0", 4576, 2576),
  ],
  sinhagad: [
    photos.sinhagad,
    g("f/f6/Sinhagad_Fort_%2849146%29.jpg", "Looking out through a stone gateway on Sinhagad", "Suraj Digrase · CC0", 2252, 4000),
    g("e/e7/Sinhagad_Fort_%2885650%29.jpg", "Hills and clouds from the top of Sinhagad", "Suraj Digrase · CC0", 2252, 4000),
    g("3/35/Sinhagad_Fort_%2847642%29.jpg", "Statues recreating the battle of Sinhagad", "Suraj Digrase · CC0", 4000, 2252),
    g("0/0d/Sinhagad_Fort_%2815815%29.jpg", "Green slopes under a blue sky at Sinhagad", "Suraj Digrase · CC0", 4000, 2252),
  ],
  rajmachi: [
    photos.rajmachi,
    g("2/26/Rajmachi_Fort.JPG", "Shrivardhan fort's rock summit at Rajmachi", "Rhushiraj Patil · CC BY-SA 3.0", 4000, 3000),
    g("4/42/Rajmachi_fort_side_view.jpg", "Rajmachi's green hills from the side", "Bharath Gottemukkula · CC BY-SA 4.0", 4032, 2268),
    g("b/b3/Rajmachi_Fort_Water_Storage.JPG", "The ridge near Rajmachi's water cisterns", "Rhushiraj Patil · CC BY-SA 3.0", 4000, 3000),
    g("f/f4/Rajmachi_Fort_%28153460031%29.jpeg", "Rajmachi's fort walls in the dry season", "Rohit Nair · CC0", 2048, 1365),
  ],
  ratangad: [
    photos.ratangad,
    g("2/2d/Ratangad_Ganesh_Darwaja.jpg", "Steps cut into the rock at Ganesh Darwaja, Ratangad", "Jitu Vide · CC BY-SA 4.0", 4608, 3456),
    g("f/f3/Way_to_Ratangad_via_ladders.jpg", "The ladder route up to Ratangad", "Jitu Vide · CC BY-SA 4.0", 4608, 3456),
  ],
  lohagad: [
    photos.lohagad,
    g("6/6e/Lohagad_Fort_Narayan_Darwaza_3.jpg", "Narayan Darwaja, one of Lohagad's gates", "Rangan Datta · CC BY-SA 4.0", 4928, 3264),
    g("c/ce/Bastions_of_Lohagad_Fort_2.jpg", "A curved bastion of Lohagad fort", "Rangan Datta · CC BY-SA 4.0", 4928, 3264),
    g("0/0f/Bastions_of_Lohagad_Fort_7.jpg", "Bastions on the edge of Lohagad", "Rangan Datta · CC BY-SA 4.0", 4928, 3264),
  ],
  torna: [
    photos.torna,
    g("e/ed/Torna_entrance.jpg", "The rocky approach to Torna's entrance", "Amogh Sarpotdar · CC BY-SA 2.0", 3072, 2304),
    g("8/8a/View_of_Torna_Fort_Form_Torna_1.jpg", "Green valleys below Torna fort", "Vaibhavthegreat · CC BY-SA 4.0", 2124, 3874),
    g("7/74/Torna_fort_in_colour.jpg", "A historic coloured print of Torna fort", "Unknown author · Public domain", 1288, 950),
  ],
  raigad: [
    photos.raigad,
    g("c/c1/Raigad_Fort_Plateau.JPG", "Ruins across the Raigad plateau", "Chetan Karkhanis · CC BY-SA 3.0", 4368, 2912),
    g("b/b9/Raigad_fort_towers.jpg", "Stone towers on Raigad fort", "Rohit Gowaikar · CC BY-SA 2.0", 1600, 1200),
  ],
  andharban: [
    photos.andharban,
    g("6/60/Andharban_Forest.jpg", "Mist over the Andharban forest", "Swapnilgorivale · CC BY-SA 3.0", 4000, 3000),
    g("3/35/Andharban_Jungle_trek.jpg", "Tall trees on the Andharban trail", "Lokesh2343 · CC BY 4.0", 2304, 4096),
    g("7/72/Andharban_Waterfalls.jpg", "Waterfalls in the monsoon mist at Andharban", "Lokesh2343 · CC BY 4.0", 8192, 6144),
  ],
  devkund: [
    photos.devkund,
    g("2/2c/Devkund_waterfalls.jpg", "The full drop of Devkund waterfall", "Kautuk1 · CC BY-SA 4.0", 2304, 4096),
    g("b/b9/B612-2017-06-21-02-30-06...abhi.jpg", "Devkund's pool below the falls", "Abhishekkshinde · CC BY-SA 4.0", 4616, 1728),
  ],
};

/** Every photo used on the site, for the credits page. */
export const allPhotos = (): Photo[] => {
  const seen = new Set<string>();
  return [...Object.values(photos), ...Object.values(galleries).flat()].filter((p) => {
    if (p.file.startsWith("/") || seen.has(p.file)) return false;
    seen.add(p.file);
    return true;
  });
};
