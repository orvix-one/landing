import './styles.css';
import { PLANS, whatsappUrl } from '@/content/site';
import { HourSelector } from '@/shared/components/plans/HourSelector';
import { ButtonLink } from '@/shared/components/ui/Button';
import { ElectricBorder } from '@/shared/components/ui/ElectricBorder';
import { Highlight } from '@/shared/components/ui/Highlight';
import { Icon } from '@/shared/components/ui/Icon';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';

export function PlansPage() {
  const { included, fde, fixed, closing } = PLANS;

  return (
    <>
      <section className="section plans" aria-labelledby="planes-title">
        <div className="container">
          <header className="section-header">
            <h1 id="planes-title" className="section-header__title">
              <Highlight text={PLANS.title} />
            </h1>
            <p className="section-header__subtitle">
              <Highlight text={PLANS.subtitle} variant="ink" />
            </p>
          </header>
          <div className="plans__panel">
            <HourSelector />
          </div>

          <h2 className="plans__subtitle">
            <Highlight text={included.title} variant="ink" />
          </h2>
          <ul className="plans__included">
            {included.items.map((item) => (
              <li key={item.title} className="plans__perk">
                <Icon name={item.icon} size={22} className="plans__perk-icon" />
                <span className="plans__perk-title">{item.title}</span>
                <span className="plans__perk-text">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section plans-other" aria-label={`${fde.kicker} · ${fixed.cta}`}>
        <div className="container plans-other__grid">
          <ElectricBorder
            className="plans-other__featured"
            borderRadius={22}
            strands={2}
            chaos={0.4}
            spread={0.45}
            thickness={1.4}
            glow={0.6}
            arcs={0.6}
            flicker={0.4}
            speed={0.8}
          >
            <article className="plans-other__card">
              <p className="plans-other__kicker">{fde.kicker}</p>
              <h2 className="plans-other__title">
                <Highlight text={fde.title} />
              </h2>
              <p className="plans-other__text">{fde.text}</p>
              <ul className="plans-other__list">
                {fde.points.map((point) => (
                  <li key={point}>
                    <Icon name="check" size={18} className="plans-other__check" />
                    {point}
                  </li>
                ))}
              </ul>
              <ButtonLink href={whatsappUrl(fde.whatsappMessage)} external>
                {fde.cta}
              </ButtonLink>
            </article>
          </ElectricBorder>

          <article className="plans-other__card plans-other__card--plain">
            <h2 className="plans-other__title">
              <Highlight text={fixed.question} variant="ink" />
            </h2>
            <p className="plans-other__text">{fixed.text}</p>
            <div className="plans-other__cta">
              <ButtonLink
                href={whatsappUrl(fixed.whatsappMessage)}
                external
                variant="secondary"
                block
              >
                {fixed.cta}
              </ButtonLink>
            </div>
          </article>
        </div>
      </section>

      <section className="section plans-closing" aria-labelledby="planes-closing-title">
        <div className="container">
          <SectionHeader
            id="planes-closing-title"
            title={closing.title}
            subtitle={closing.text}
            center
          />
          <div className="plans-closing__actions">
            <ButtonLink href={closing.cta.href}>{closing.cta.label}</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
