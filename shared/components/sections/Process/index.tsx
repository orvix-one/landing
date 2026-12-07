import './styles.css';
import { Fragment } from 'react';
import { PROCESS } from '@/content/site';
import { Icon } from '@/shared/components/ui/Icon';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';

export function Process() {
  const last = PROCESS.steps.length - 1;

  return (
    <section id="proceso" className="section" aria-labelledby="proceso-title">
      <div className="container">
        <SectionHeader
          id="proceso-title"
          title={PROCESS.title}
          subtitle={PROCESS.subtitle}
          center
        />
        <ol className="process__steps">
          {PROCESS.steps.map((step, index) => (
            <Fragment key={step.title}>
              <li
                className={index === last ? 'process__step process__step--final' : 'process__step'}
              >
                <div className="process__circle">
                  <Icon name={step.icon} size={40} />
                  <span className="process__badge" aria-hidden="true">
                    {index + 1}
                  </span>
                </div>
                <h3 className="process__title">{step.title}</h3>
                <p className="process__text">{step.text}</p>
                <p className="process__output">→ {step.output}</p>
              </li>
              {index < last && (
                <li
                  className="process__connector"
                  aria-hidden="true"
                  style={{ '--delay': `${index * 0.35}s` } as React.CSSProperties}
                >
                  <svg viewBox="0 0 48 24" fill="none" className="process__arrow">
                    <path className="process__arrow-line" d="M2 12h40" />
                    <path className="process__arrow-head" d="M36 6l6 6-6 6" />
                  </svg>
                </li>
              )}
            </Fragment>
          ))}
        </ol>
      </div>
    </section>
  );
}
