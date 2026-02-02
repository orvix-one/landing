'use client';

import CalendarIcon from '@icons/calendar.svg';
import { Button } from 'primereact/button';
import { useTranslation } from 'react-i18next';

export default function MainIndex() {
  const { t } = useTranslation();

  return (
    <main>
      <section id="marketing-automation" className="home-hero" aria-label="Hero">
        <h1 className="home-hero__title">{t('hero.title')}</h1>
        <p className="home-hero__subheader">{t('hero.subheader')}</p>
      </section>

      <section className="home-sphere" aria-hidden>
        <div className="home-sphere__orb" />
      </section>

      <section className="home-cta" aria-label="Call to action">
        <Button className="home-cta__button" outlined>
          <CalendarIcon style={{ width: 30, height: 30, color: 'white' }} />
          {t('footer.hero.button')}
        </Button>
      </section>
    </main>
  );
}
