'use client';

import './styles.css';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { OrbitalSystem } from '@/shared/components/OrbitalSystem';
import { WaitingListForm } from '@/shared/components/WaitingListForm';

type Props = {
  className?: string;
};

export default function Home({ className = '' }: Props) {
  const { t } = useTranslation();
  const problemRef = useRef<HTMLElement | null>(null);
  const [problemVisible, setProblemVisible] = useState(false);

  useEffect(() => {
    if (!problemRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setProblemVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(problemRef.current);

    return () => observer.disconnect();
  }, []);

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
          className={`home-problem fade-in-up ${problemVisible ? 'fade-in-up--visible' : ''}`.trim()}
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

        <section id="solution" className="home-orbital" aria-label="Marketing Automation Process">
          <p className="home-orbital__eyebrow">{t('orbital.eyebrow')}</p>
          <OrbitalSystem />
        </section>

        <section id="waiting-list" className="home-cta" aria-label="Call to action">
          <WaitingListForm />
        </section>
      </main>
    </div>
  );
}
