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

/** Wraps a button in the current: a primary charges on hover or focus, a secondary is always live and surges on hover or focus. Six sparks (one per isotype arm) on click. */
type ChargeProps = {
  children: ReactNode;
  variant: 'primary' | 'secondary';
  block?: boolean;
};

const SURGE = { strands: 3, chaos: 0.6, thickness: 1.5, glow: 0.9, intensity: 1.2, arcs: 1.1 };
const IDLE = { strands: 2, chaos: 0.45, thickness: 1.3, glow: 0.65, intensity: 0.9, arcs: 0.6 };

export function Charge({ children, variant, block }: ChargeProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const engaged = hovered || focused;
  const outline = variant === 'secondary';

  return (
    <ElectricBorder
      className={clsx('charge', {
        'charge--live': engaged,
        'charge--block': block,
      })}
      active={outline || engaged}
      borderRadius={999}
      offset={2}
      revealTime={0.04}
      spread={0.45}
      flicker={0.3}
      {...(engaged ? SURGE : IDLE)}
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
