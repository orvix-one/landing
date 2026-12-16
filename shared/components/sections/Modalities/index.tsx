import './styles.css';
import { MODALITIES, PLANS } from '@/content/site';
import { ButtonLink } from '@/shared/components/ui/Button';
import { ElectricBorder } from '@/shared/components/ui/ElectricBorder';
import { Icon } from '@/shared/components/ui/Icon';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';

export function Modalities() {
  return (
    <section id="modalidades" className="section modalities" aria-labelledby="modalidades-title">
      <div className="container">
        <SectionHeader
          id="modalidades-title"
          title={MODALITIES.title}
          subtitle={MODALITIES.subtitle}
        />
        <div className="modalities__grid">
          {MODALITIES.items.map((item, index) => {
            const card = (
              <article key={item.id} className="modalities__card">
                <p className="modalities__kicker">
                  {item.kicker}
                  {'badge' in item && <span className="modalities__badge">{item.badge}</span>}
                </p>
                <h3 className="modalities__title">{item.title}</h3>
                <p className="modalities__text">{item.text}</p>
                {'popularPlans' in item ? (
                  <>
                    <p className="modalities__label">{item.popularLabel}</p>
                    <ul className="modalities__plans">
                      {PLANS.items
                        .filter((plan) =>
                          (item.popularPlans as readonly string[]).includes(plan.id)
                        )
                        .map((plan) => (
                          <li key={plan.id} className="modalities__plan">
                            <span className="modalities__plan-name">{plan.name}</span>
                            <span className="modalities__plan-hours">
                              {plan.hours}
                              <small> {PLANS.perWeek}</small>
                            </span>
                          </li>
                        ))}
                    </ul>
                  </>
                ) : (
                  <>
                    <p className="modalities__label">{MODALITIES.bestFor}</p>
                    <ul className="modalities__list">
                      {item.bestFor.map((point) => (
                        <li key={point} className="modalities__item">
                          <Icon name="check" size={18} className="modalities__check" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                <ButtonLink href={item.href} variant={index === 0 ? 'primary' : 'secondary'} block>
                  {item.cta}
                </ButtonLink>
              </article>
            );
            return 'featured' in item ? (
              <ElectricBorder
                key={item.id}
                className="modalities__featured"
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
                {card}
              </ElectricBorder>
            ) : (
              card
            );
          })}
        </div>
      </div>
    </section>
  );
}
