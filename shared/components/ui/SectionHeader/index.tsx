import './styles.css';
import clsx from 'clsx';

type Props = {
  id?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  center?: boolean;
};

export function SectionHeader({ id, eyebrow, title, subtitle, center }: Props) {
  return (
    <header className={clsx('section-header', { 'section-header--center': center })}>
      <p className="section-header__eyebrow">{eyebrow}</p>
      <h2 id={id} className="section-header__title">
        {title}
      </h2>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </header>
  );
}
