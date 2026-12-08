import './styles.css';

import clsx from 'clsx';

type WordmarkProps = {
  className?: string;
  spin?: boolean;
  lockup?: 'replace' | 'side' | 'above';
};

// Decorative only: the parent element carries the accessible name.
export function Wordmark({ className, spin = false, lockup = 'replace' }: WordmarkProps) {
  return (
    <span
      className={clsx('wordmark', `wordmark--${lockup}`, { 'wordmark--spin': spin }, className)}
      aria-hidden="true"
    >
      <span className="wordmark__mark">
        <span className="wordmark__iso" />
      </span>
      <span className="wordmark__text">
        <span className="wordmark__o">o</span>rvix
      </span>
    </span>
  );
}
