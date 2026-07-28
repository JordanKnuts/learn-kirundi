type Props = {
  /** Nombre de leçons terminées. */
  done: number;
  /** Nombre total de leçons. */
  total: number;
  height?: number;
};

/**
 * Bandeau tressé : la progression se lit comme un panier agaseke
 * dont les chevrons se remplissent au fur et à mesure.
 */
export default function ZigzagProgress({ done, total, height = 44 }: Props) {
  const teeth = Math.max(total, 1);
  const width = 100;
  const step = width / teeth;
  const ratio = Math.min(done / teeth, 1);

  const points: string[] = [];
  for (let i = 0; i <= teeth * 2; i++) {
    const x = (i * step) / 2;
    const y = i % 2 === 0 ? height - 6 : 6;
    points.push(`${x},${y}`);
  }
  const path = `M ${points.join(" L ")}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className="w-full"
      style={{ height }}
      role="img"
      aria-label={`${done} leçon${done > 1 ? "s" : ""} terminée${
        done > 1 ? "s" : ""
      } sur ${total}`}
    >
      <defs>
        <clipPath id="woven-fill">
          <rect x="0" y="0" width={width * ratio} height={height} />
        </clipPath>
      </defs>
      <path
        d={path}
        fill="none"
        stroke="#2A5749"
        strokeWidth="5"
        strokeLinecap="square"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={path}
        fill="none"
        stroke="#D9A441"
        strokeWidth="5"
        strokeLinecap="square"
        vectorEffect="non-scaling-stroke"
        clipPath="url(#woven-fill)"
        style={{ transition: "clip-path 600ms ease" }}
      />
    </svg>
  );
}
