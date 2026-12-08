'use client';

import { type ReactNode, useEffect, useState } from 'react';
import clsx from 'clsx';

export function PrintButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => window.print()}>
      {children}
    </button>
  );
}

export function RevealOnScroll() {
  useEffect(() => {
    const root = document.querySelector('.quote');
    if (!root) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    root.classList.add('quote--reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
    );

    for (const element of root.querySelectorAll('[data-reveal]')) {
      observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return null;
}

export function QuoteBar({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={clsx('quote-bar', { 'quote-bar--visible': visible })} aria-hidden={!visible}>
      {children}
    </div>
  );
}
