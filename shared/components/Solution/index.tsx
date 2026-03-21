'use client';

import './styles.css';

import { useTranslation } from 'react-i18next';

export function Solution() {
  const { t } = useTranslation();

  return (
    <div className="solution">
      <div className="solution__inner">
        <div className="solution__steps" aria-label={t('solution.steps.ariaLabel')}>
          <article className="solution__step solution__step--1">
            <div className="solution__circle">
              <span className="solution__step-icon" aria-hidden="true">
                @
              </span>
              <span className="solution__step-badge" aria-hidden="true">
                1
              </span>
            </div>
            <h3 className="solution__step-headline">{t('solution.steps.step1.headline')}</h3>
            <p className="solution__step-description">{t('solution.steps.step1.description')}</p>
          </article>

          <div className="solution__connector" aria-hidden="true">
            <svg className="solution__connector-svg" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12h14M14 7l5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <article className="solution__step solution__step--2">
            <div className="solution__circle">
              <span className="solution__step-icon" aria-hidden="true">
                ◎
              </span>
              <span className="solution__step-badge" aria-hidden="true">
                2
              </span>
            </div>
            <h3 className="solution__step-headline">{t('solution.steps.step2.headline')}</h3>
            <p className="solution__step-description">{t('solution.steps.step2.description')}</p>
          </article>

          <div className="solution__connector" aria-hidden="true">
            <svg className="solution__connector-svg" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12h14M14 7l5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <article className="solution__step solution__step--3">
            <div className="solution__circle">
              <span className="solution__step-icon" aria-hidden="true">
                ✦
              </span>
              <span className="solution__step-badge" aria-hidden="true">
                3
              </span>
            </div>
            <h3 className="solution__step-headline">{t('solution.steps.step3.headline')}</h3>
            <p className="solution__step-description">{t('solution.steps.step3.description')}</p>
          </article>
        </div>
      </div>
    </div>
  );
}
