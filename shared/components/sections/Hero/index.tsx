import './styles.css';
import { HERO, whatsappUrl } from '@/content/site';
import { ButtonLink } from '@/shared/components/ui/Button';
import { Highlight } from '@/shared/components/ui/Highlight';

export function Hero() {
  const [initial, ...rest] = HERO.brand.toUpperCase();

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <h1 id="hero-title" className="hero__heading">
          <span className="hero__wordmark" aria-label={HERO.brand}>
            <span className="hero__initial" aria-hidden="true">
              {initial}
            </span>
            <span aria-hidden="true">{rest.join('')}</span>
            <span className="hero__sticker" aria-hidden="true">
              {HERO.sticker}
            </span>
          </span>
          <span className="hero__statement">
            <Highlight text={HERO.statement} />
          </span>
        </h1>

        <div className="hero__footer">
          <p className="hero__lead">{HERO.lead}</p>
          <ul className="hero__facts">
            {HERO.facts.map((fact) => (
              <li key={fact.text}>
                <b>{fact.strong}</b>
                {fact.text}
              </li>
            ))}
          </ul>
          <div className="hero__actions">
            <ButtonLink href={HERO.primaryCta.href}>{HERO.primaryCta.label}</ButtonLink>
            <ButtonLink href={whatsappUrl()} variant="secondary" external>
              {HERO.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
