import { create } from 'zustand';
import type { ContactModality } from '@/lib/contact';

type ContactState = {
  modality: ContactModality;
  projectType: string;
  setModality: (modality: ContactModality) => void;
  setProjectType: (projectType: string) => void;
};

/** Lets CTAs across the page preselect options in the contact form. */
export const useContactStore = create<ContactState>((set) => ({
  modality: '',
  projectType: '',
  setModality: (modality) => set({ modality }),
  setProjectType: (projectType) => set({ projectType }),
}));
