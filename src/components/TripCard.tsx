import Link from "next/link";
import { difficultyLabel, formatPrice, getDestination, type Difficulty, type Trip } from "@/lib/data";
import { PhotoImg } from "./PhotoImg";

export function TripCard({ trip, className = "" }: { trip: Trip; className?: string }) {
  const dest = getDestination(trip.destination)!;
  return (
    <article
      data-card
      className={`group relative flex flex-col overflow-hidden rounded-[28px] bg-bone text-forest shadow-[0_30px_60px_-30px_rgba(12,10,9,0.45)] ${className}`}
    >
      <div className="relative h-52 overflow-hidden md:h-60">
        <div className="relative h-full w-full scale-105 transition-transform duration-700 ease-out group-hover:scale-115">
          <PhotoImg photo={dest.photo} width={960} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/20" />
        <span className="absolute left-4 top-4 rounded-full bg-bone/90 px-3 py-1 text-xs font-bold text-forest backdrop-blur">
          {trip.date}
        </span>
        {trip.status === "soon" ? (
          <span className="absolute right-4 top-4 rounded-full bg-ember px-3 py-1 text-xs font-bold text-bone">
            Bookings open soon
          </span>
        ) : (
          trip.seatsLeft <= 10 && (
            <span className="absolute right-4 top-4 rounded-full bg-ink/70 px-3 py-1 text-xs font-bold text-bone backdrop-blur">
              {trip.seatsLeft} seats left
            </span>
          )
        )}
        <span className="absolute bottom-3 right-5 font-marathi text-2xl text-bone drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
          {dest.marathi}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-forest/55">
          <span>{trip.duration}</span>
          <span>{dest.altitude ? `▲ ${dest.altitude}` : dest.kind}</span>
        </div>
        <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight">
          <Link href={`/trips/${trip.slug}`} className="after:absolute after:inset-0">
            {dest.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-forest/70">{trip.tagline}</p>
        <div className="mt-auto flex items-center justify-between border-t border-forest/10 pt-5">
          <DifficultyMeter level={trip.difficulty} />
          <div className="flex items-center gap-3">
            <span className="font-display text-xl font-semibold">{formatPrice(trip.price)}</span>
            <span
              aria-hidden
              className="grid size-10 place-items-center rounded-full bg-forest text-bone transition group-hover:-rotate-45 group-hover:bg-ember"
            >
              →
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function DifficultyMeter({ level, light = false }: { level: Difficulty; light?: boolean }) {
  const label = difficultyLabel(level);
  return (
    <div className="flex items-center gap-2" title={`Difficulty: ${label}`}>
      <div className="flex gap-1">
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={`h-3 w-1.5 rounded-full ${n <= level ? "bg-ember" : light ? "bg-sand/20" : "bg-forest/15"}`}
          />
        ))}
      </div>
      <span className={`text-xs font-semibold ${light ? "text-sand/70" : "text-forest/60"}`}>{label}</span>
    </div>
  );
}
