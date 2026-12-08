'use client';

import { useEffect, useState } from 'react';
import { NAV } from '@/content/site';
import { Icon } from '@/shared/components/ui/Icon';
import { THEME_STORAGE_KEY, type Theme } from './theme';

export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  }, []);

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be blocked (private mode); the theme still applies for this visit.
    }
  };

  return (
    <button
      type="button"
      className={className}
      aria-label={theme === 'dark' ? NAV.toLightTheme : NAV.toDarkTheme}
      onClick={toggle}
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={20} />
    </button>
  );
}
