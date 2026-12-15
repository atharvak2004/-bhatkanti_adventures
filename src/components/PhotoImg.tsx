import Image from "next/image";
import { photoUrl, type Photo, type PhotoWidth } from "@/lib/photos";

type Props = {
  photo: Photo;
  width?: PhotoWidth;
  className?: string;
  priority?: boolean;
  /** "cover" fills the frame (default), "contain" shows the whole photo */
  fit?: "cover" | "contain";
  sizes?: string;
};

/** A cover-fit photo filling its (relatively positioned) parent. */
export function PhotoImg({ photo, width = 1280, className = "", priority = false, fit = "cover", sizes = "100vw" }: Props) {
  return (
    <Image
      src={photoUrl(photo, width)}
      alt={photo.alt}
      fill
      unoptimized
      priority={priority}
      sizes={sizes}
      className={`${fit === "contain" ? "object-contain" : "object-cover"} ${className}`}
    />
  );
}

export function PhotoCredit({ photo, className = "" }: { photo: Photo; className?: string }) {
  if (!photo.credit) return null;
  return (
    <p className={`text-[10px] tracking-wide text-bone/60 ${className}`}>
      Photo: {photo.credit} · Wikimedia Commons
    </p>
  );
}
