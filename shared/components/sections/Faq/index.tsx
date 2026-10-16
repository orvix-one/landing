import './styles.css';
import { FAQ } from '@/content/site';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';

export function Faq() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="container faq__container">
        <SectionHeader id="faq-title" eyebrow={FAQ.eyebrow} title={FAQ.title} />
        <div className="faq__list">
          {FAQ.items.map((item) => (
            <details key={item.q} name="faq" className="faq__item">
              <summary className="faq__question">{item.q}</summary>
              <p className="faq__answer">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
