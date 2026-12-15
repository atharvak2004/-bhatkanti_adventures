import { sahyadriRidge } from "@/lib/ridge";
import type { Art } from "@/lib/data";
import { Fort } from "./Fort";

type Props = {
  art: Art;
  /** wide = hero banner proportions */
  wide?: boolean;
  className?: string;
};

/** Illustrated Sahyadri landscape generated from a seed and palette. */
export function Landscape({ art, wide = false, className = "h-full w-full" }: Props) {
  const W = wide ? 1440 : 480;
  const H = wide ? 720 : 320;
  const { palette, seed } = art;
  const ridges = [
    sahyadriRidge({ seed, width: W, height: H, base: H * 0.66, variance: H * 0.28 }),
    sahyadriRidge({ seed: seed + 5, width: W, height: H, base: H * 0.8, variance: H * 0.25 }),
    sahyadriRidge({ seed: seed + 9, width: W, height: H, base: H * 0.97, variance: H * 0.19 }),
  ];
  const fortX = W * 0.62;
  const id = `sky-${art.id}-${wide ? "w" : "c"}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={palette.sky[0]} />
          <stop offset="1" stopColor={palette.sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id})`} />
      <circle data-art-sun cx={W * 0.27} cy={H * 0.37} r={H * 0.12} fill={palette.sun} opacity={0.95} />
      {ridges.map((r, i) => (
        <g key={i} data-art-layer={i}>
          <path d={r.d} fill={palette.ridges[i]} />
          {i === 0 && art.fort && (
            <Fort
              x={fortX}
              y={r.yAt(fortX) + 2}
              width={wide ? 150 : 60}
              height={wide ? 28 : 12}
              fill={palette.ridges[0]}
            />
          )}
        </g>
      ))}
    </svg>
  );
}
