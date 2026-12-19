// Photos are listed in public/content.json under "photos" and referred to by name everywhere else.
import content from "../../public/content.json";

export type Photo = {
  /** Commons path ("a/ab/Name.jpg"), a local path starting with "/", or a full https:// URL */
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
  if (photo.file.startsWith("/") || /^https?:\/\//.test(photo.file)) return photo.file;
  // Wikimedia won't upscale: ask for the original file when it is smaller than the requested width
  if (photo.w && width >= photo.w) return `https://upload.wikimedia.org/wikipedia/commons/${photo.file}`;
  const name = photo.file.split("/").pop();
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${photo.file}/${width}px-${name}`;
}

const library: Record<string, Photo> = content.photos;

/** Looks up a photo by its name in content.json, with a clear error if the name is wrong. */
export function getPhoto(name: string, usedBy: string): Photo {
  const photo = library[name];
  if (!photo) throw new Error(`content.json: ${usedBy} uses the photo "${name}", but there is no photo with that name under "photos".`);
  if (!photo.file || !photo.alt) throw new Error(`content.json: photo "${name}" needs both a "file" and an "alt" description.`);
  return photo;
}

/** Photos the page designs use directly (hero collages, banners). Keep these names in content.json. */
const named = ["trekker", "monsoon", "hills", "valley", "cliffs"] as const;
export const photos = Object.fromEntries(named.map((n) => [n, getPhoto(n, "the site design")])) as Record<(typeof named)[number], Photo>;

/** Every Wikimedia photo used on the site, for the credits page. */
export const allPhotos = (): Photo[] => {
  const seen = new Set<string>();
  return Object.values(library).filter((p) => {
    if (p.file.startsWith("/") || /^https?:\/\//.test(p.file) || seen.has(p.file)) return false;
    seen.add(p.file);
    return true;
  });
};
