import './styles.css';
import { Fragment } from 'react';

type Props = {
  text: string;
  variant?: 'underline' | 'ink';
};

/** Renders `*keyword*` segments of copy with the mint accent. */
export function Highlight({ text, variant = 'underline' }: Props) {
  return text.split(/\*([^*]+)\*/).map((part, index) =>
    index % 2 === 0 ? (
      <Fragment key={`${index}-${part}`}>{part}</Fragment>
    ) : (
      <span key={`${index}-${part}`} className={`highlight highlight--${variant}`}>
        {part}
        {variant === 'underline' && (
          <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 14 C50 4 120 4 198 12" />
          </svg>
        )}
      </span>
    )
  );
}
