'use client';

import { useMemo, useSyncExternalStore } from 'react';
import type { Theme } from '@/shared/components/ui/ThemeToggle/theme';

export type Current = { theme: Theme; color: string; glowColor: string };

const DARK: Current = { theme: 'dark', color: '#f3f0ff', glowColor: '#9f87f5' };

const toHex = (value: string) => {
  const rgb = /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(value);
  if (!rgb) return value.trim();
  return `#${rgb
    .slice(1, 4)
    .map((channel) => Math.round(Number(channel)).toString(16).padStart(2, '0'))
    .join('')}`;
};

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
};

const themeOf = (): Theme =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

/** The electric current's colors, read from the color-current tokens and kept in sync with data-theme. */
export function useCurrent(): Current {
  const theme = useSyncExternalStore(subscribe, themeOf, () => DARK.theme);

  return useMemo(() => {
    if (typeof document === 'undefined') return DARK;
    const style = getComputedStyle(document.documentElement);
    return {
      theme,
      color: toHex(style.getPropertyValue('--color-current')) || DARK.color,
      glowColor: toHex(style.getPropertyValue('--color-current-glow')) || DARK.glowColor,
    };
  }, [theme]);
}
