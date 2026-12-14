'use client';

import { NAV } from '@/content/site';
import { Icon } from '@/shared/components/ui/Icon';
import { useCurrent } from '@/shared/hooks/useCurrent';
import { THEME_STORAGE_KEY, type Theme } from './theme';

export function ThemeToggle({ className, label }: { className?: string; label?: boolean }) {
  const { theme } = useCurrent();

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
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
      {label && (theme === 'dark' ? NAV.lightTheme : NAV.darkTheme)}
    </button>
  );
}
