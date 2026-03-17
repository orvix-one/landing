'use client';

import './styles.css';

import { useTranslation } from 'react-i18next';

export function Solution() {
  const { t } = useTranslation();

  return (
    <div className="solution">
      <div className="solution__inner">
        <div className="solution__steps" aria-label={t('solution.steps.ariaLabel')}>
          <article className="solution__step-card solution__step-card--1">
            <div className="solution__ghost-number">1</div>
            <div className="solution__icon-wrapper" aria-hidden="true">
              <span className="solution__icon">@</span>
            </div>
            <p className="solution__step-label">{t('solution.steps.step1.label')}</p>
            <h3 className="solution__step-headline">{t('solution.steps.step1.headline')}</h3>
            <p className="solution__step-description">{t('solution.steps.step1.description')}</p>
            <p className="solution__micro-detail">{t('solution.steps.step1.microDetail')}</p>
          </article>

          <div className="solution__connector" aria-hidden="true">
            <svg className="solution__connector-svg" viewBox="0 0 20 20" fill="none">
              <path
                d="M4 10h12M12 6l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <article className="solution__step-card solution__step-card--2">
            <div className="solution__ghost-number">2</div>
            <div className="solution__icon-wrapper" aria-hidden="true">
              <span className="solution__icon">◎</span>
            </div>
            <p className="solution__step-label">{t('solution.steps.step2.label')}</p>
            <h3 className="solution__step-headline">{t('solution.steps.step2.headline')}</h3>
            <p className="solution__step-description">{t('solution.steps.step2.description')}</p>
            <p className="solution__micro-detail">{t('solution.steps.step2.microDetail')}</p>
          </article>

          <div className="solution__connector" aria-hidden="true">
            <svg className="solution__connector-svg" viewBox="0 0 20 20" fill="none">
              <path
                d="M4 10h12M12 6l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <article className="solution__step-card solution__step-card--3">
            <div className="solution__ghost-number">3</div>
            <div className="solution__icon-wrapper" aria-hidden="true">
              <span className="solution__icon">✦</span>
            </div>
            <p className="solution__step-label">{t('solution.steps.step3.label')}</p>
            <h3 className="solution__step-headline">{t('solution.steps.step3.headline')}</h3>
            <p className="solution__step-description">{t('solution.steps.step3.description')}</p>
            <p className="solution__micro-detail">{t('solution.steps.step3.microDetail')}</p>
          </article>
        </div>
      </div>
    </div>
  );
}
