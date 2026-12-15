type FortProps = {
  x: number;
  y: number;
  width?: number;
  height?: number;
  fill: string;
  flag?: string;
  flagClassName?: string;
};

/** A small hill-fort silhouette with crenellated walls, two bastions and a bhagwa flag. */
export function Fort({
  x,
  y,
  width = 120,
  height = 22,
  fill,
  flag = "#ff6a13",
  flagClassName,
}: FortProps) {
  const half = width / 2;
  let wall = `M${-half},4 L${-half},${-height}`;
  for (let cx = -half; cx < half - 6; cx += 9) {
    wall += ` L${cx},${-height - 6} L${cx + 5},${-height - 6} L${cx + 5},${-height}`;
    wall += ` L${cx + 9},${-height}`;
  }
  wall += ` L${half},${-height} L${half},4 Z`;

  const tower = height + 12;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={wall} fill={fill} />
      <path
        d={`M${-half - 8},4 L${-half - 8},${-tower + 6} Q${-half},${-tower - 4} ${-half + 8},${-tower + 6} L${-half + 8},4 Z`}
        fill={fill}
      />
      <path
        d={`M${half - 8},4 L${half - 8},${-tower + 6} Q${half},${-tower - 4} ${half + 8},${-tower + 6} L${half + 8},4 Z`}
        fill={fill}
      />
      <rect x={-1} y={-height - 44} width={2} height={44} fill={fill} />
      <path
        className={flagClassName}
        d={`M1,${-height - 44} L26,${-height - 37} L1,${-height - 30} Z`}
        fill={flag}
      />
    </g>
  );
}
