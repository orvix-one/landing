import './styles.css';
import Image from 'next/image';
import { TEAM } from '@/content/site';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';

export function Team() {
  return (
    <section id="equipo" className="section team" aria-labelledby="equipo-title">
      <div className="container">
        <SectionHeader id="equipo-title" title={TEAM.title} subtitle={TEAM.subtitle} />
        <figure className="team__photo">
          {TEAM.photo.src ? (
            <Image
              src={TEAM.photo.src}
              alt={TEAM.photo.alt}
              fill
              sizes="(width >= 1160px) 1160px, 100vw"
            />
          ) : (
            <figcaption className="team__placeholder">{TEAM.photo.placeholder}</figcaption>
          )}
        </figure>
      </div>
    </section>
  );
}
