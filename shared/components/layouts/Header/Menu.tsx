'use client';

import { type CSSProperties, type SyntheticEvent, useEffect, useRef, useState } from 'react';
import { NAV } from '@/content/site';
import { ElectricArc, type Point } from '@/shared/components/ui/ElectricArc';
import { ThemeToggle } from '@/shared/components/ui/ThemeToggle';

type Props = { open: boolean; onClose: (returnFocus?: boolean) => void };

type Orbit = { source: Point; points: Point[]; mobile: boolean };

const MOBILE_MAX = 640;
const SOURCE_INSET = 28;
const EDGE = 16;

/* Half an ellipse hanging from the spark source (rising from it on mobile, where the thumb is), read left to right. */
const orbitOf = (width: number, height: number, itemWidths: number[]): Orbit => {
  const mobile = width < MOBILE_MAX;
  const source = { x: width / 2, y: mobile ? height - SOURCE_INSET : SOURCE_INSET };
  const rx = mobile ? width * 0.34 : Math.min(width * 0.36, 420);
  const ry = mobile ? height * 0.62 : Math.min(height * 0.58, 320);
  const last = Math.max(1, itemWidths.length - 1);
  const points = itemWidths.map((itemWidth, index) => {
    const angle = Math.PI * (0.12 + 0.76 * (index / last));
    const half = itemWidth / 2 + EDGE;
    return {
      x: Math.min(width - half, Math.max(half, source.x - Math.cos(angle) * rx)),
      y: source.y + (mobile ? -1 : 1) * Math.sin(angle) * ry,
    };
  });
  return { source, points, mobile };
};

export function Menu({ open, onClose }: Props) {
  const navRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<(HTMLLIElement | null)[]>([]);
  const [orbit, setOrbit] = useState<Orbit | null>(null);
  const [target, setTarget] = useState<Point | null>(null);
  const [wasOpen, setWasOpen] = useState(open);

  if (open !== wasOpen) {
    setWasOpen(open);
    setTarget(null);
  }

  useEffect(() => {
    if (!open) return undefined;
    const place = () =>
      setOrbit(
        orbitOf(
          window.innerWidth,
          window.innerHeight,
          itemsRef.current.map((item) => item?.offsetWidth ?? 0)
        )
      );
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose(true);
    };
    const frame = requestAnimationFrame(place);
    navRef.current?.querySelector<HTMLElement>('a, button')?.focus({ preventScroll: true });
    window.addEventListener('resize', place);
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', place);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const charge = (event: SyntheticEvent<HTMLLIElement>) => {
    if (event.type === 'focus' && !(event.target as Element).matches(':focus-visible')) return;
    const option = event.currentTarget.firstElementChild?.getBoundingClientRect();
    if (!option || !orbit) return;
    setTarget({
      x: option.left + option.width / 2,
      y: orbit.mobile ? option.bottom + 2 : option.top - 2,
    });
  };
  const discharge = () => setTarget(null);

  const options = [
    ...[...NAV.links, NAV.cta].map((link) => (
      <a key={link.href} href={link.href} className="menu__link" onClick={() => onClose()}>
        {link.label}
      </a>
    )),
    <ThemeToggle key="theme" className="menu__theme" label />,
  ];

  return (
    <nav
      ref={navRef}
      id="main-nav"
      className="menu"
      aria-label="Principal"
      data-open={open || undefined}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {open && orbit && (
        <ElectricArc className="menu__current" source={orbit.source} target={target} />
      )}
      <ul className="menu__options">
        {options.map((option, index) => {
          const point = orbit?.points[index];
          const style = {
            '--i': index,
            left: point?.x,
            top: point?.y,
          } as CSSProperties;
          return (
            <li
              key={option.key}
              ref={(item) => {
                itemsRef.current[index] = item;
              }}
              className="menu__option"
              style={style}
              onPointerEnter={charge}
              onPointerLeave={discharge}
              onFocus={charge}
              onBlur={discharge}
            >
              {option}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
