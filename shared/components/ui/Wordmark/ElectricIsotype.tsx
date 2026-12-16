'use client';

import { ElectricLogo } from '@/shared/components/ui/ElectricLogo';
import { useCurrent } from '@/shared/hooks/useCurrent';

export function ElectricIsotype() {
  const { theme, color, glowColor } = useCurrent();

  return (
    <ElectricLogo
      src="/brand/isotype.svg"
      className="wordmark__electric"
      theme={theme}
      color={color}
      glowColor={glowColor}
      scale={0.6}
      strands={4}
      bend={0.6}
      crackle={1.5}
      arcs={1}
      speed={2.5}
      glow={0.9}
      interactive={false}
    />
  );
}
