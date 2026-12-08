const POINTS: { x: number; y: number }[] = [
  { x: 92, y: 96 },
  { x: 548, y: 70 },
  { x: 590, y: 318 },
  { x: 236, y: 152 },
  { x: 318, y: 112 },
  { x: 430, y: 270 },
  { x: 168, y: 268 },
  { x: 320, y: 214 },
  { x: 496, y: 168 },
];

const HUB_INDEX = 7;

export function EstanciaMap() {
  const hub = POINTS[HUB_INDEX];

  return (
    <svg
      className="estancia-map"
      viewBox="0 0 640 400"
      fill="none"
      role="img"
      aria-label="Esquema de la estancia con los 9 puntos de control"
    >
      <defs>
        <pattern id="estancia-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path className="estancia-map__grid" d="M32 0H0V32" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="640" height="400" fill="url(#estancia-grid)" />
      <path
        className="estancia-map__boundary"
        d="M58 70 C 170 40, 300 52, 420 40 S 600 34, 612 90 C 626 170, 604 250, 616 330 C 560 368, 420 360, 300 366 S 96 372, 44 330 C 30 250, 52 160, 58 70 Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        className="estancia-map__road"
        d="M58 236 C 160 220, 220 300, 330 292 S 520 300, 616 250"
        strokeWidth="1.5"
        strokeDasharray="2 7"
        strokeLinecap="round"
      />

      {POINTS.map((point, index) =>
        index === HUB_INDEX ? null : (
          <path
            key={`link-${point.x}-${point.y}`}
            className="estancia-map__link"
            d={`M${hub.x} ${hub.y} Q ${(hub.x + point.x) / 2} ${Math.min(hub.y, point.y) - 30} ${point.x} ${point.y}`}
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        )
      )}

      <circle className="estancia-map__ring" cx={hub.x} cy={hub.y} r="36" strokeDasharray="3 5" />
      <circle className="estancia-map__ring" cx={hub.x} cy={hub.y} r="58" />

      {POINTS.map((point, index) => (
        <g key={`point-${point.x}-${point.y}`} transform={`translate(${point.x} ${point.y})`}>
          <circle
            className={index === HUB_INDEX ? 'estancia-map__hub' : 'estancia-map__point'}
            r="15"
            strokeWidth="1.5"
          />
          <text className="estancia-map__label" y="4.5" textAnchor="middle" fontSize="13">
            {index + 1}
          </text>
        </g>
      ))}
    </svg>
  );
}
