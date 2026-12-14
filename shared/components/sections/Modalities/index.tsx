import './styles.css';
import { MODALITIES } from '@/content/site';
import { buttonClass } from '@/shared/components/ui/Button';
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
                <p className="modalities__label">{MODALITIES.bestFor}</p>
                <ul className="modalities__list">
                  {item.bestFor.map((point) => (
                    <li key={point} className="modalities__item">
                      <Icon name="check" size={18} className="modalities__check" />
                      {point}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contacto"
                  className={buttonClass(index === 0 ? 'primary' : 'secondary', { block: true })}
                >
                  {item.cta}
                </a>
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
