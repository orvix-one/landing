import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { buttonClass } from '@/shared/components/ui/Button';
import { Highlight } from '@/shared/components/ui/Highlight';
import { Wordmark } from '@/shared/components/ui/Wordmark';
import { PrintButton, QuoteBar, RevealOnScroll } from './client';
import {
  benefits,
  confidentiality,
  considerations,
  controlPoints,
  deliverables,
  hero,
  investment,
  methodology,
  methodologyNote,
  nextStage,
  nextStep,
  portalDeliverable,
  presentation,
  problems,
  signatories,
  surveyAreas,
  WHATSAPP_URL,
  whySurvey,
} from './content';
import { EstanciaMap } from './illustrations/EstanciaMap';
import { Icon } from './illustrations/Icons';
import { PortalMock } from './illustrations/PortalMock';

function OrvixLockup({ size = 'md' }: { size?: 'sm' | 'md' }) {
  return (
    <span className={`orvix-lockup orvix-lockup--${size}`} role="img" aria-label="Orvix">
      <Wordmark lockup="side" />
    </span>
  );
}

function NexoraLogo({ className }: { className?: string }) {
  return (
    <Image
      className={`nexora-logo ${className ?? ''}`}
      src="/cotizaciones/nexora-logo.png"
      alt="Nexora"
      width={981}
      height={254}
    />
  );
}

function Brands({ size = 'md' }: { size?: 'sm' | 'md' }) {
  return (
    <div className={`quote-brands quote-brands--${size}`}>
      <OrvixLockup size={size} />
      <span className="quote-brands__by">by</span>
      <NexoraLogo className="quote-brands__nexora" />
    </div>
  );
}

function AcceptButton({ small }: { small?: boolean }) {
  return (
    <a
      className={buttonClass('primary', { small })}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
    >
      Aceptar propuesta
    </a>
  );
}

function PdfButton({ small }: { small?: boolean }) {
  return (
    <PrintButton className={`${buttonClass('secondary', { small })} quote-pdf`}>
      Descargar PDF
    </PrintButton>
  );
}

type SectionProps = {
  id: string;
  number: number;
  title: string;
  children: ReactNode;
  className?: string;
};

function Section({ id, number, title, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`quote-section ${className}`} aria-labelledby={`${id}-title`}>
      <header className="quote-section__head" data-reveal>
        <span className="quote-section__number">{String(number).padStart(2, '0')}</span>
        <h2 id={`${id}-title`} className="quote-section__title">
          {title}
        </h2>
      </header>
      {children}
    </section>
  );
}

function Hero() {
  return (
    <header className="quote-hero">
      <div className="quote-hero__visual" aria-hidden="true">
        <span className="quote-hero__ring quote-hero__ring--1" />
        <span className="quote-hero__ring quote-hero__ring--2" />
        <span className="quote-hero__ring quote-hero__ring--3" />
        <span className="quote-hero__iso" />
      </div>

      <div className="quote-hero__body">
        <div data-hero style={{ '--i': 0 } as CSSProperties}>
          <Brands />
        </div>
        <h1 className="quote-hero__title" data-hero style={{ '--i': 1 } as CSSProperties}>
          <Highlight text={hero.title} />
        </h1>
        <p className="quote-hero__subtitle" data-hero style={{ '--i': 2 } as CSSProperties}>
          {hero.subtitle}
        </p>
        <div className="quote-hero__actions" data-hero style={{ '--i': 3 } as CSSProperties}>
          <a className={buttonClass('primary')} href="#inversion">
            Ver inversión
          </a>
          <PdfButton />
        </div>
      </div>

      <dl className="quote-hero__facts" data-hero style={{ '--i': 4 } as CSSProperties}>
        {hero.facts.map((fact) => (
          <div key={fact.label} className="quote-hero__fact">
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <ul className="quote-stats" data-hero style={{ '--i': 5 } as CSSProperties}>
        {hero.stats.map((stat) => (
          <li key={stat.label} className="quote-stats__item">
            <span className="quote-stats__value">
              {stat.value}
              {stat.unit && <small>{stat.unit}</small>}
            </span>
            <span className="quote-stats__label">{stat.label}</span>
          </li>
        ))}
      </ul>
    </header>
  );
}

export function Proposal() {
  return (
    <div className="quote">
      <QuoteBar>
        <OrvixLockup size="sm" />
        <div className="quote-bar__actions">
          <PdfButton small />
          <AcceptButton small />
        </div>
      </QuoteBar>

      <Hero />

      <main className="quote__main">
        <Section id="presentacion" number={1} title="Presentación">
          <div className="quote-prose" data-reveal>
            {presentation.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <div className="quote-team" data-reveal>
            {presentation.team.map((member) => (
              <article key={member.brand} className="quote-team__card">
                <div className="quote-team__brand">
                  {member.brand === 'orvix' ? (
                    <OrvixLockup size="sm" />
                  ) : (
                    <NexoraLogo className="quote-team__nexora" />
                  )}
                </div>
                <h3 className="quote-team__role">{member.role}</h3>
                <ul className="quote-team__items">
                  {member.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
            <span className="quote-team__join" aria-hidden="true">
              +
            </span>
          </div>
          <p className="quote-callout" data-reveal>
            {presentation.unity}
          </p>
        </Section>

        <Section id="por-que" number={2} title="Por qué empezar con un relevamiento">
          <div className="quote-split" data-reveal>
            <div className="quote-prose">
              {whySurvey.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <blockquote className="quote-highlight">{whySurvey.highlight}</blockquote>
          </div>
        </Section>

        <Section id="alcance" number={3} title="Alcance del relevamiento">
          <h3 className="quote-subtitle" data-reveal>
            Problemas que se van a analizar
          </h3>
          <p className="quote-muted" data-reveal>
            Son los problemas que el propietario identificó en el cuestionario inicial.
          </p>
          <ul className="quote-problems" data-reveal>
            {problems.map((problem) => (
              <li key={problem.label} className="quote-problems__item">
                <Icon name={problem.icon} className="quote-icon" />
                <span>{problem.label}</span>
              </li>
            ))}
          </ul>

          <div className="quote-map" data-reveal>
            <div className="quote-map__canvas">
              <EstanciaMap />
              <span className="quote-map__note">Esquema ilustrativo</span>
            </div>
            <div className="quote-map__legend">
              <h3 className="quote-subtitle">Hasta 9 puntos de control</h3>
              <ol>
                {controlPoints.map((point, index) => (
                  <li key={point}>
                    <span className="quote-map__dot">{index + 1}</span>
                    {point}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <h3 className="quote-subtitle" data-reveal>
            Qué se releva
          </h3>
          <div className="quote-cards">
            {surveyAreas.map((area) => (
              <article key={area.title} className="quote-card" data-reveal>
                <Icon name={area.icon} className="quote-icon quote-icon--lg" />
                <h4 className="quote-card__title">{area.title}</h4>
                <p className="quote-card__body">{area.body}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="entregables" number={4} title="Entregables">
          <div className="quote-deliverables">
            <ol className="quote-list" data-reveal>
              {deliverables.map((item, index) => (
                <li key={item}>
                  <span className="quote-list__index">{index + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
            <article className="quote-portal" data-reveal>
              <PortalMock />
              <div className="quote-portal__text">
                <span className="quote-list__index">{deliverables.length + 1}</span>
                <div>
                  <h3 className="quote-card__title">{portalDeliverable.title}</h3>
                  <p className="quote-card__body">{portalDeliverable.body}</p>
                </div>
              </div>
            </article>
          </div>
        </Section>

        <Section id="metodologia" number={5} title="Metodología">
          <ol className="quote-timeline">
            {methodology.map((step, index) => (
              <li key={step.title} className="quote-timeline__step" data-reveal>
                <span className="quote-timeline__marker">{index + 1}</span>
                <div>
                  <h3 className="quote-timeline__title">
                    {step.title}
                    {step.tag && <span className="quote-tag">{step.tag}</span>}
                  </h3>
                  <p className="quote-card__body">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="quote-note" data-reveal>
            <strong>Plazo:</strong> {methodologyNote}
          </p>
        </Section>

        <Section id="inversion" number={6} title="Inversión" className="quote-section--investment">
          <p className="quote-muted" data-reveal>
            <strong>Equipo asignado:</strong> {investment.team}
          </p>
          <div className="quote-investment" data-reveal>
            <article className="quote-price">
              <h3 className="quote-price__concept">{investment.concept}</h3>
              <p className="quote-price__amount">
                <span className="quote-price__currency">Bs</span>
                {investment.amount}
              </p>
              <p className="quote-price__includes">
                <strong>Incluye:</strong> {investment.includes}
              </p>
              <div className="quote-payments">
                <span className="quote-payments__label">Forma de pago</span>
                <div className="quote-payments__bar">
                  {investment.payments.map((payment) => (
                    <div key={payment.label} className="quote-payments__part">
                      <span className="quote-payments__share">{payment.share}</span>
                      <span className="quote-payments__amount">{payment.amount}</span>
                      <span className="quote-payments__desc">{payment.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            <dl className="quote-terms">
              <div className="quote-terms__row">
                <dt>{investment.extraDay.label}</dt>
                <dd className="quote-terms__strong">{investment.extraDay.amount}</dd>
              </div>
              {investment.terms.map((term) => (
                <div key={term.label} className="quote-terms__row">
                  <dt>{term.label}</dt>
                  <dd>{term.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="quote-fineprint" data-reveal>
            {investment.disclaimer}
          </p>
        </Section>

        <Section id="siguiente-etapa" number={7} title="Siguiente etapa">
          <p className="quote-callout" data-reveal>
            {nextStage}
          </p>
        </Section>

        <Section id="beneficios" number={8} title="Beneficios para la estancia">
          <ul className="quote-benefits" data-reveal>
            {benefits.map((benefit) => (
              <li key={benefit}>
                <Icon name="check" className="quote-icon" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="consideraciones" number={9} title="Consideraciones">
          <p className="quote-prose quote-prose--narrow" data-reveal>
            {considerations}
          </p>
        </Section>

        <Section
          id="proximo-paso"
          number={10}
          title="Próximo paso"
          className="quote-section--accept"
        >
          <p className="quote-prose quote-prose--narrow" data-reveal>
            {nextStep}
          </p>
          <div className="quote-accept__actions" data-reveal>
            <AcceptButton />
            <PdfButton />
          </div>

          <div className="quote-signatures" data-reveal>
            <h3 className="quote-subtitle">Aceptación de la propuesta</h3>
            <div className="quote-signatures__grid">
              {signatories.map((signatory) => (
                <div key={signatory.party} className="quote-signature">
                  <h4 className="quote-signature__party">{signatory.party}</h4>
                  {['Nombre', 'Cargo', 'Firma', 'Fecha'].map((field) => (
                    <div key={field} className="quote-signature__line">
                      <span>{field}</span>
                      <span className="quote-signature__value">
                        {field === 'Nombre' ? signatory.name : ''}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Section>
      </main>

      <footer className="quote-footer">
        <Brands size="sm" />
        <p>{confidentiality}</p>
      </footer>

      <RevealOnScroll />
    </div>
  );
}
