import { AiTech } from '@/shared/components/sections/AiTech';
import { Contact } from '@/shared/components/sections/Contact';
import { Faq } from '@/shared/components/sections/Faq';
import { Hero } from '@/shared/components/sections/Hero';
import { Modalities } from '@/shared/components/sections/Modalities';
import { Process } from '@/shared/components/sections/Process';
import { Projects } from '@/shared/components/sections/Projects';
import { Services } from '@/shared/components/sections/Services';
import { Why } from '@/shared/components/sections/Why';

export default function Page() {
  return (
    <>
      <Hero />
      <Why />
      <Services />
      <Modalities />
      <Process />
      <AiTech />
      <Projects />
      <Faq />
      <Contact />
    </>
  );
}
