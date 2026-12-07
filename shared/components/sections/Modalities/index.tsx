import './styles.css';
import { MODALITIES } from '@/content/site';
import { buttonClass } from '@/shared/components/ui/Button';
import { Icon } from '@/shared/components/ui/Icon';
import { PreselectLink } from '@/shared/components/ui/PreselectLink';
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
          {MODALITIES.items.map((item, index) => (
            <article key={item.id} className="modalities__card">
              <p className="modalities__kicker">
                {item.kicker}
                {'badge' in item && <span className="modalities__badge">{item.badge}</span>}
              </p>
              <h3 className="modalities__title">{item.title}</h3>
              <p className="modalities__text">{item.text}</p>
              <p className="modalities__label">{MODALITIES.bestFor}</p>
              <ul className="modalities__list">
                {item.bestFor.map((point) => (
                  <li key={point} className="modalities__item">
                    <Icon name="check" size={18} className="modalities__check" />
                    {point}
                  </li>
                ))}
              </ul>
              <PreselectLink
                modality={item.id}
                className={buttonClass(index === 0 ? 'primary' : 'secondary', { block: true })}
              >
                {item.cta}
              </PreselectLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
