import type { Metadata } from 'next';
import { AiTech } from '@/shared/components/sections/AiTech';
import { Clients } from '@/shared/components/sections/Clients';
import { Contact } from '@/shared/components/sections/Contact';
import { Faq } from '@/shared/components/sections/Faq';
import { Hero } from '@/shared/components/sections/Hero';
import { Modalities } from '@/shared/components/sections/Modalities';
import { Process } from '@/shared/components/sections/Process';
import { Services } from '@/shared/components/sections/Services';
import { Team } from '@/shared/components/sections/Team';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Page() {
  return (
    <>
      <Hero />
      <Clients />
      <Services />
      <Modalities />
      <Process />
      <AiTech />
      <Team />
      <Faq />
      <Contact />
    </>
  );
}
