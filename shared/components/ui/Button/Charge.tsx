'use client';

import { type MouseEvent, type ReactNode, useState } from 'react';
import clsx from 'clsx';
import { ElectricBorder } from '@/shared/components/ui/ElectricBorder';

const SPARKS = 6;

const spark = (event: MouseEvent<HTMLDivElement>) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = event.currentTarget;
  const rect = root.getBoundingClientRect();
  const burst = document.createElement('span');
  burst.className = 'charge__sparks';
  burst.style.left = `${event.clientX ? event.clientX - rect.left : rect.width / 2}px`;
  burst.style.top = `${event.clientY ? event.clientY - rect.top : rect.height / 2}px`;
  for (let index = 0; index < SPARKS; index++) {
    const line = document.createElement('i');
    line.style.setProperty('--angle', `${index * 60 + 30}deg`);
    burst.appendChild(line);
  }
  root.appendChild(burst);
  burst.addEventListener('animationend', () => burst.remove(), { once: true });
};

/** Charges a button with the current on hover or focus: the border and label switch to the current and the button crackles; six sparks (one per isotype arm) on click. */
export function Charge({ children, className }: { children: ReactNode; className?: string }) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  return (
    <ElectricBorder
      className={clsx('charge', { 'charge--live': hovered || focused }, className)}
      active={hovered || focused}
      borderRadius={999}
      offset={2}
      revealTime={0.04}
      strands={3}
      chaos={0.7}
      spread={0.45}
      thickness={1.6}
      glow={1.1}
      intensity={1.5}
      flicker={0.3}
      arcs={1.5}
      interactive={false}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) => setFocused(event.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
      onClick={spark}
    >
      {children}
    </ElectricBorder>
  );
}
