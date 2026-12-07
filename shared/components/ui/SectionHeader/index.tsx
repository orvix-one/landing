import './styles.css';
import clsx from 'clsx';
import { Highlight } from '@/shared/components/ui/Highlight';

type Props = {
  id?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
};

export function SectionHeader({ id, title, subtitle, center }: Props) {
  return (
    <header className={clsx('section-header', { 'section-header--center': center })}>
      <h2 id={id} className="section-header__title">
        <Highlight text={title} />
      </h2>
      {subtitle && (
        <p className="section-header__subtitle">
          <Highlight text={subtitle} variant="ink" />
        </p>
      )}
    </header>
  );
}
