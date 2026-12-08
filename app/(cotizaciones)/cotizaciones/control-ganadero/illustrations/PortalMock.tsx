const BARS = [46, 72, 58, 88, 64, 96, 78];
const MODULES = ['Diésel', 'Maquinaria', 'Personal', 'Accesos', 'Ganado'];

export function PortalMock() {
  return (
    <svg
      className="portal-mock"
      viewBox="0 0 560 340"
      fill="none"
      role="img"
      aria-label="Maqueta del portal con reportes y alertas"
    >
      <rect
        className="portal-mock__frame"
        x="0.75"
        y="0.75"
        width="558.5"
        height="338.5"
        rx="18"
        strokeWidth="1.5"
      />
      <path className="portal-mock__rule" d="M1 44H559" />
      <circle className="portal-mock__dot" cx="24" cy="22" r="4.5" />
      <circle className="portal-mock__dot" cx="40" cy="22" r="4.5" />
      <circle className="portal-mock__dot" cx="56" cy="22" r="4.5" />
      <rect className="portal-mock__muted" x="200" y="14" width="160" height="16" rx="8" />

      <path className="portal-mock__rule" d="M128 45V339" />
      {MODULES.map((label, index) => (
        <g key={label} transform={`translate(20 ${76 + index * 34})`}>
          <rect
            className={index === 0 ? 'portal-mock__active' : 'portal-mock__none'}
            width="88"
            height="24"
            rx="8"
          />
          <text
            className={index === 0 ? 'portal-mock__text-active' : 'portal-mock__text'}
            x="12"
            y="16"
            fontSize="11"
          >
            {label}
          </text>
        </g>
      ))}

      <rect className="portal-mock__panel" x="148" y="64" width="248" height="252" rx="12" />
      <text className="portal-mock__title" x="166" y="90" fontSize="12">
        Reportes
      </text>
      {BARS.map((height, index) => (
        <rect
          key={`bar-${index}-${height}`}
          className="portal-mock__bar"
          style={{ animationDelay: `${index * 0.08}s` }}
          x={172 + index * 30}
          y={296 - height * 1.5}
          width="16"
          height={height * 1.5}
          rx="5"
        />
      ))}
      <path className="portal-mock__rule" d="M166 296H380" />

      <rect className="portal-mock__panel" x="412" y="64" width="128" height="252" rx="12" />
      <text className="portal-mock__title" x="428" y="90" fontSize="12">
        Alertas
      </text>
      {[0, 1, 2, 3].map((row) => (
        <g key={`alert-${row}`} transform={`translate(428 ${110 + row * 50})`}>
          <rect
            className={row === 0 ? 'portal-mock__alert-active' : 'portal-mock__alert'}
            width="96"
            height="38"
            rx="9"
          />
          <circle
            className={row === 0 ? 'portal-mock__signal' : 'portal-mock__muted'}
            cx="16"
            cy="19"
            r="5"
          />
          <rect className="portal-mock__line" x="28" y="12" width="54" height="5" rx="2.5" />
          <rect
            className="portal-mock__line portal-mock__line--short"
            x="28"
            y="22"
            width="36"
            height="5"
            rx="2.5"
          />
        </g>
      ))}
    </svg>
  );
}
