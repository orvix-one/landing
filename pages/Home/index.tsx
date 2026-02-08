'use client';

import './styles.css';

import CalendarIcon from '@icons/calendar.svg';
import { Button } from 'primereact/button';
import { useTranslation } from 'react-i18next';
import { OrbitalSystem } from '@/shared/components/OrbitalSystem';

type Props = {
  className?: string;
};

export default function Home({ className = '' }: Props) {
  const { t } = useTranslation();

  return (
    <div className={`home ${className}`.trim()}>
      <main>
        <section id="marketing-automation" className="home-hero" aria-label="Hero">
          <h1 className="home-hero__title">{t('hero.title')}</h1>
          <p className="home-hero__subheader">{t('hero.subheader')}</p>
        </section>

        <section className="home-orbital" aria-label="Marketing Automation Process">
          <OrbitalSystem />
        </section>

        <section className="home-cta" aria-label="Call to action">
          <Button
            className="home-cta__button"
            outlined
            onClick={() =>
              window.open('https://wa.me/59165510510', '_blank', 'noopener,noreferrer')
            }
          >
            <CalendarIcon style={{ width: 30, height: 30, color: 'white' }} />
            {t('footer.hero.button')}
          </Button>
        </section>
      </main>
    </div>
  );
}
