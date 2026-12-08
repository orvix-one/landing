const PATHS = {
  shield: ['M12 3l8 3v6c0 4.5-3.2 8.3-8 9-4.8-.7-8-4.5-8-9V6l8-3z', 'M9 12l2 2 4-4'],
  bolt: ['M13 2L4 14h7l-1 8 9-12h-7l1-8z'],
  split: ['M4 5h6v14H4z', 'M14 5h6v14h-6z'],
  layout: ['M3 4h18v16H3z', 'M3 9h18', 'M9 9v11'],
  rocket: [
    'M5 15c-1 1-2 4-2 6 2 0 5-1 6-2',
    'M14 4c3-1 6-1 7-1 0 1 0 4-1 7l-6 6-5-5 5-7z',
    'M15 9h.01',
  ],
  globe: [
    'M12 3a9 9 0 100 18 9 9 0 000-18z',
    'M3 12h18',
    'M12 3c3 3 3 15 0 18',
    'M12 3c-3 3-3 15 0 18',
  ],
  chart: ['M4 20V4', 'M4 20h16', 'M8 16v-5', 'M12 16V8', 'M16 16v-3'],
  plug: ['M9 3v5', 'M15 3v5', 'M6 8h12v3a6 6 0 01-12 0V8z', 'M12 17v4'],
  spark: ['M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3z'],
  search: ['M11 4a7 7 0 100 14 7 7 0 000-14z', 'M20 20l-4-4'],
  layers: ['M12 3l9 5-9 5-9-5 9-5z', 'M3 13l9 5 9-5'],
  code: ['M8 7l-5 5 5 5', 'M16 7l5 5-5 5', 'M14 4l-4 16'],
  arrow: ['M5 12h14', 'M13 6l6 6-6 6'],
  menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
  close: ['M6 6l12 12', 'M18 6L6 18'],
  check: ['M5 12l4 4 10-10'],
  whatsapp: ['M3 21l1.6-4.7A9 9 0 1112 21a9 9 0 01-4.4-1.2L3 21z'],
  mail: ['M3 5h18v14H3z', 'M3 6l9 7 9-7'],
  sun: [
    'M12 8a4 4 0 100 8 4 4 0 000-8z',
    'M12 2v2',
    'M12 20v2',
    'M4.9 4.9l1.4 1.4',
    'M17.7 17.7l1.4 1.4',
    'M2 12h2',
    'M20 12h2',
    'M4.9 19.1l1.4-1.4',
    'M17.7 6.3l1.4-1.4',
  ],
  moon: ['M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z'],
  pin: ['M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z', 'M12 12a2 2 0 100-4 2 2 0 000 4z'],
} as const;

export type IconName = keyof typeof PATHS;

type Props = {
  name: string;
  size?: number;
  className?: string;
};

/** Decorative stroke icon. Pair it with visible text; it is hidden from assistive tech. */
export function Icon({ name, size = 24, className }: Props) {
  const paths = PATHS[name as IconName];
  if (!paths) return null;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
