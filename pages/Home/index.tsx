'use client';

import './styles.css';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { OrbitalSystem } from '@/shared/components/OrbitalSystem';
import { Solution } from '@/shared/components/Solution';
import { WaitingListForm } from '@/shared/components/WaitingListForm';

type Props = {
  className?: string;
};

export default function Home({ className = '' }: Props) {
  const { t } = useTranslation();
  const problemRef = useRef<HTMLElement | null>(null);

  return (
    <div className={`home ${className}`.trim()}>
      <main>
        <section id="marketing-automation" className="home-hero" aria-label="Hero">
          <h1 className="home-hero__title">{t('hero.title')}</h1>
          <p className="home-hero__subheader">{t('hero.subheader')}</p>
          <a href="#waiting-list" className="home-hero__button">
            {t('hero.cta')}
          </a>
        </section>

        <section
          ref={problemRef}
          id="problem"
          className="home-problem"
          aria-label={t('problem.eyebrow')}
        >
          <div className="home-problem__inner">
            <p className="home-problem__eyebrow">{t('problem.eyebrow')}</p>
            <h2 className="home-problem__headline">
              {t('problem.headlineLine1')}
              <span className="home-problem__headlineLine2">{t('problem.headlineLine2')}</span>
            </h2>
            <p className="home-problem__body">
              <span className="home-problem__bodyLine">{t('problem.bodyLine1')}</span>
              <span className="home-problem__bodyLine">{t('problem.bodyLine2')}</span>
            </p>
          </div>
        </section>

        <section id="solution" className="home-solution" aria-label="Solution">
          <p className="home-solution__eyebrow">{t('solution.eyebrow')}</p>
          <Solution />
        </section>

        <section id="future" className="home-orbital" aria-label="Marketing Automation Process">
          <p className="home-orbital__eyebrow">{t('orbital.eyebrow')}</p>
          <p className="home-orbital__subheader">{t('orbital.subheader')}</p>
          <OrbitalSystem />
        </section>

        <section id="waiting-list" className="home-cta" aria-label="Call to action">
          <WaitingListForm />
        </section>
      </main>
    </div>
  );
}
