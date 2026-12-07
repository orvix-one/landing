import './styles.css';

import clsx from 'clsx';

// Decorative only: the parent element carries the accessible name.
type WordmarkProps = {
  className?: string;
  spin?: boolean;
  // Fixed lockup; without it the lockup follows the options bar (data-lockup).
  lockup?: 'side' | 'above';
};

export function Wordmark({ className, spin = false, lockup }: WordmarkProps) {
  return (
    <span
      className={clsx(
        'wordmark',
        lockup && `wordmark--${lockup}`,
        { 'wordmark--spin': spin },
        className
      )}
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
