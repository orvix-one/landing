import type { ReactNode } from 'react';

export type IconName =
  | 'diesel'
  | 'tractor'
  | 'clock'
  | 'person'
  | 'moon'
  | 'gate'
  | 'cattle'
  | 'flow'
  | 'pin'
  | 'camera'
  | 'signal'
  | 'dashboard'
  | 'check';

const PATHS: Record<IconName, ReactNode> = {
  diesel: (
    <>
      <path d="M12 3.5c3.2 4 5.5 7.1 5.5 10a5.5 5.5 0 0 1-11 0c0-2.9 2.3-6 5.5-10Z" />
      <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
    </>
  ),
  tractor: (
    <>
      <circle cx="7.5" cy="16" r="4" />
      <circle cx="7.5" cy="16" r="1" />
      <circle cx="18.5" cy="17.5" r="2.5" />
      <path d="M3.5 13V7.5h6l2 5h6.5a2 2 0 0 1 2 2v.5" />
      <path d="M14 12.5V8.5M11.5 16H16" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c1-3.5 3.8-5.5 7-5.5s6 2 7 5.5" />
    </>
  ),
  moon: (
    <>
      <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z" />
      <path d="M17 4v3M15.5 5.5h3" />
    </>
  ),
  gate: (
    <>
      <path d="M3.5 20V5M20.5 20V5M3.5 8.5h17M3.5 15.5h17" />
      <path d="M7.5 8.5l4.5 7M12 8.5l4.5 7" />
    </>
  ),
  cattle: (
    <>
      <path d="M7.5 7.5C5 7.5 3.5 6.3 3 4.5c2 0 3.6.6 4.6 1.6M16.5 7.5c2.5 0 4-1.2 4.5-3-2 0-3.6.6-4.6 1.6" />
      <path d="M7.5 6.5h9l-.6 8c-.3 3-2 5-3.9 5s-3.6-2-3.9-5Z" />
      <path d="M10.5 16.5h.01M13.5 16.5h.01" />
    </>
  ),
  flow: (
    <>
      <rect x="3.5" y="4" width="7" height="5" rx="1.5" />
      <rect x="13.5" y="15" width="7" height="5" rx="1.5" />
      <path d="M7 9v3.5h10V15" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 0 0-13 0c0 5.4 6.5 11 6.5 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  camera: (
    <>
      <rect x="3" y="7.5" width="12" height="9" rx="2" />
      <path d="M15 11l5.5-3v8L15 13" />
    </>
  ),
  signal: (
    <>
      <path d="M5 19.5v-3M9.5 19.5v-6M14 19.5v-9M18.5 19.5v-12" />
    </>
  ),
  dashboard: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M7.5 13.5v-3M12 13.5v-6M16.5 13.5V9.5M8.5 20.5h7" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
