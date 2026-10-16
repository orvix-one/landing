'use client';

import type { ReactNode } from 'react';
import type { ContactModality } from '@/lib/contact';
import { useContactStore } from '@/shared/store/contact';

type Props = {
  className?: string;
  modality?: ContactModality;
  projectType?: string;
  children: ReactNode;
};

/** Anchor to #contacto that also preselects form options. Works as a plain link without JS. */
export function PreselectLink({ className, modality, projectType, children }: Props) {
  const setModality = useContactStore((state) => state.setModality);
  const setProjectType = useContactStore((state) => state.setProjectType);

  return (
    <a
      href="#contacto"
      className={className}
      onClick={() => {
        if (modality) setModality(modality);
        if (projectType) setProjectType(projectType);
      }}
    >
      {children}
    </a>
  );
}
