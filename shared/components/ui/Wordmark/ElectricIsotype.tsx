'use client';

import { useEffect, useState } from 'react';
import { ElectricLogo } from '@/shared/components/ui/ElectricLogo';
import type { Theme } from '@/shared/components/ui/ThemeToggle/theme';

const COLORS: Record<Theme, { color: string; glowColor: string }> = {
  dark: { color: '#ecc7ff', glowColor: '#ad6dff' },
  light: { color: '#5b3fd1', glowColor: '#8b6cf0' },
};

const readTheme = (): Theme =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

export function ElectricIsotype() {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    setTheme(readTheme());
    const observer = new MutationObserver(() => setTheme(readTheme()));
    observer.observe(document.documentElement, { attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  return (
    <ElectricLogo
      src="/brand/isotype.svg"
      className="wordmark__electric"
      theme={theme}
      {...COLORS[theme]}
      scale={0.6}
      strands={4}
      bend={0.6}
      crackle={1.5}
      arcs={1}
      speed={2.5}
      glow={0.9}
    />
  );
}
