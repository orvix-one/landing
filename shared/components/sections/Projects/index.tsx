import './styles.css';
import { PROJECTS } from '@/content/site';
import { Icon } from '@/shared/components/ui/Icon';
import { PreselectLink } from '@/shared/components/ui/PreselectLink';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';

export function Projects() {
  return (
    <section id="proyectos" className="section projects" aria-labelledby="proyectos-title">
      <div className="container">
        <SectionHeader id="proyectos-title" eyebrow={PROJECTS.eyebrow} title={PROJECTS.title} />
        <ul className="projects__grid">
          {PROJECTS.items.map((project, index) => (
            <li key={project.type}>
              <PreselectLink projectType={project.projectType} className="projects__card">
                <span className="projects__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="projects__type">{project.type}</span>
                <h3 className="projects__headline">{project.headline}</h3>
                <span className="projects__cta">
                  {PROJECTS.cta}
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
