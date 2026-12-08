'use client';

import './styles.css';

import { type ReactNode, useEffect, useState } from 'react';
import clsx from 'clsx';

type Phase = 'intro' | 'leaving' | 'done';

const INTRO_MS = 3000;
const INTRO_REDUCED_MS = 800;
const LEAVE_MS = 900;
const WORDMARK = ['o', 'r', 'v', 'i', 'x'];

export function OrvixIntro({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>('intro');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const leaveTimer = window.setTimeout(
      () => setPhase('leaving'),
      reduced ? INTRO_REDUCED_MS : INTRO_MS
    );
    const doneTimer = window.setTimeout(
      () => setPhase('done'),
      (reduced ? INTRO_REDUCED_MS : INTRO_MS) + LEAVE_MS
    );
    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('orvix-intro-lock', phase === 'intro');
    return () => document.documentElement.classList.remove('orvix-intro-lock');
  }, [phase]);

  return (
    <>
      {phase !== 'done' && (
        <div
          className={clsx('orvix-intro', { 'orvix-intro--leaving': phase === 'leaving' })}
          role="status"
          aria-label="Cargando propuesta"
        >
          <div className="orvix-intro__stage">
            <span className="orvix-intro__orbit" />
            <span className="orvix-intro__orbit orvix-intro__orbit--outer" />
            <span className="orvix-intro__iso" />
          </div>
          <p className="orvix-intro__wordmark" aria-hidden="true">
            {WORDMARK.map((letter, index) => (
              <span key={letter} style={{ animationDelay: `${0.9 + index * 0.09}s` }}>
                {letter}
              </span>
            ))}
          </p>
        </div>
      )}
      <div className={clsx('orvix-intro__content', { 'is-ready': phase !== 'intro' })}>
        {children}
      </div>
    </>
  );
}
