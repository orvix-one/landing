import './styles.css';
import { WHY } from '@/content/site';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';

export function Why() {
  return (
    <section id="por-que" className="section" aria-labelledby="por-que-title">
      <div className="container">
        <SectionHeader id="por-que-title" eyebrow={WHY.eyebrow} title={WHY.title} />
        <ul className="why__list">
          {WHY.items.map((item) => (
            <li key={item.title} className="why__item">
              <span className="why__mark" aria-hidden="true">
                {item.mark}
              </span>
              <div>
                <h3 className="why__title">{item.title}</h3>
                <p className="why__text">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
