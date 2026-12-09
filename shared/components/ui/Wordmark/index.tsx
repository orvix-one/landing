import './styles.css';

import clsx from 'clsx';
import { ElectricIsotype } from './ElectricIsotype';

type WordmarkProps = {
  className?: string;
  spin?: boolean;
  electric?: boolean;
  lockup?: 'replace' | 'side' | 'above';
};

// Decorative only: the parent element carries the accessible name.
export function Wordmark({
  className,
  spin = false,
  electric = false,
  lockup = 'replace',
}: WordmarkProps) {
  return (
    <span
      className={clsx('wordmark', `wordmark--${lockup}`, { 'wordmark--spin': spin }, className)}
      aria-hidden="true"
    >
      <span className="wordmark__mark">
        <span className="wordmark__iso" />
        {electric && (
          <span className="wordmark__fx">
            <ElectricIsotype />
          </span>
        )}
      </span>
      <span className="wordmark__text">
        <span className="wordmark__o">o</span>rvix
      </span>
    </span>
  );
}
