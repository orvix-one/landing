'use client';

import './styles.css';

import { useTranslation } from 'react-i18next';
import { OrbitalSystem } from '@/shared/components/OrbitalSystem';
import { WaitingListForm } from '@/shared/components/WaitingListForm';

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
          <WaitingListForm />
        </section>
      </main>
    </div>
  );
}
