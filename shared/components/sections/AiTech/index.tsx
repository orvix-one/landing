import './styles.css';
import { AI } from '@/content/site';
import { TECH_LOGOS } from '@/content/tech-logos';
import { Icon } from '@/shared/components/ui/Icon';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';

export function AiTech() {
  return (
    <section id="ia" className="section ai-tech" aria-labelledby="ia-title">
      <div className="container">
        <SectionHeader id="ia-title" eyebrow={AI.eyebrow} title={AI.title} />
        <ul className="ai-tech__points">
          {AI.points.map((point) => (
            <li key={point} className="ai-tech__point">
              <Icon name="check" size={20} className="ai-tech__check" />
              {point}
            </li>
          ))}
        </ul>
        <p className="ai-tech__closing">{AI.closing}</p>

        <h3 className="ai-tech__tech-title">{AI.techTitle}</h3>
        <ul className="ai-tech__logos">
          {TECH_LOGOS.map((tech) => (
            <li key={tech.name} className="ai-tech__logo">
              {tech.path ? (
                <svg
                  viewBox="0 0 24 24"
                  width="28"
                  height="28"
                  fill="currentColor"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d={tech.path} />
                </svg>
              ) : (
                <span className="ai-tech__monogram" aria-hidden="true">
                  {tech.name.slice(0, 2)}
                </span>
              )}
              <span>{tech.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
