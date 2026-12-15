// Deterministic generator for Sahyadri-style ridgelines: flat basalt
// plateaus broken by steep, terraced cliffs. Seeded so server and client
// render identical paths.

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type RidgeOptions = {
  seed: number;
  width: number;
  height: number;
  /** y of the lowest valleys */
  base: number;
  /** how far above `base` plateaus may rise */
  variance: number;
  minPlateau?: number;
  maxPlateau?: number;
};

export type Ridge = { d: string; yAt: (x: number) => number };

export function sahyadriRidge({
  seed,
  width,
  height,
  base,
  variance,
  minPlateau = width * 0.04,
  maxPlateau = width * 0.15,
}: RidgeOptions): Ridge {
  const r = mulberry32(seed);
  let x = -20;
  let y = base - r() * variance;
  const pts: [number, number][] = [[x, y]];

  while (x < width + 20) {
    const plateau = minPlateau + r() * (maxPlateau - minPlateau);
    const steps = 4;
    for (let i = 1; i <= steps; i++) {
      pts.push([x + (plateau * i) / steps, y + (r() - 0.5) * variance * 0.05]);
    }
    x += plateau;

    const ny = base - r() * variance;
    const drop = Math.abs(ny - y);
    const run = width * 0.012 + r() * drop * 0.9;
    // a small terrace halfway down the cliff
    pts.push([x + run * (0.35 + r() * 0.2), y + (ny - y) * (0.45 + r() * 0.2)]);
    pts.push([x + run * 0.6, y + (ny - y) * (0.6 + r() * 0.15)]);
    x += run;
    y = ny;
    pts.push([x, y]);
  }

  const d =
    `M${pts[0][0]},${height} ` +
    pts.map(([px, py]) => `L${px.toFixed(1)},${py.toFixed(1)}`).join(" ") +
    ` L${x.toFixed(1)},${height} Z`;

  const yAt = (qx: number) => {
    for (let i = 1; i < pts.length; i++) {
      const [x1, y1] = pts[i];
      if (x1 >= qx) {
        const [x0, y0] = pts[i - 1];
        const t = (qx - x0) / (x1 - x0 || 1);
        return y0 + (y1 - y0) * t;
      }
    }
    return base;
  };

  return { d, yAt };
}
