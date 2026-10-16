import './styles.css';
import { HERO, whatsappUrl } from '@/content/site';
import { ButtonLink } from '@/shared/components/ui/Button';

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero__clouds" aria-hidden="true">
        <span className="hero__cloud hero__cloud--1" />
        <span className="hero__cloud hero__cloud--2" />
        <span className="hero__cloud hero__cloud--3" />
      </div>

      <div className="container hero__inner">
        <h1 id="hero-title" className="hero__heading">
          <span className="hero__brand">{HERO.brand}</span>
          <span className="hero__title">{HERO.title}</span>
        </h1>
        <p className="hero__subtitle">{HERO.subtitle}</p>
        <div className="hero__actions">
          <ButtonLink href={HERO.primaryCta.href}>{HERO.primaryCta.label}</ButtonLink>
          <ButtonLink href={whatsappUrl()} variant="secondary" external>
            {HERO.secondaryCta.label}
          </ButtonLink>
        </div>
        <ul className="hero__trust">
          {HERO.trust.map((item) => (
            <li key={item} className="hero__trust-item">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
