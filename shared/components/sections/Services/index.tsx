import './styles.css';
import clsx from 'clsx';
import { SERVICES } from '@/content/site';
import { Icon } from '@/shared/components/ui/Icon';
import { PreselectLink } from '@/shared/components/ui/PreselectLink';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';

export function Services() {
  return (
    <section id="servicios" className="section services" aria-labelledby="servicios-title">
      <div className="container">
        <SectionHeader id="servicios-title" title={SERVICES.title} subtitle={SERVICES.subtitle} />
        <ul className="services__grid">
          {SERVICES.items.map((item) => (
            <li
              key={item.title}
              className={clsx('services__cell', { 'services__cell--wide': item.wide })}
            >
              <PreselectLink
                projectType={item.title}
                className={`services__tile services__tile--${item.tone}`}
              >
                <Icon name={item.icon} size={120} className="services__art" />
                <span className="services__goal">{item.goal}</span>
                <h3 className="services__title">{item.title}</h3>
                <p className="services__text">{item.text}</p>
                <span className="services__cta">
                  {SERVICES.cta}
                  <Icon name="arrow" size={18} />
                </span>
              </PreselectLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
