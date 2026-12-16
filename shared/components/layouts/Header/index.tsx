'use client';

import './styles.css';

import { useCallback, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { NAV, SITE } from '@/content/site';
import { Wordmark } from '@/shared/components/ui/Wordmark';
import { Menu } from './Menu';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const progress = range > 0 ? Math.min(1, window.scrollY / range) : 0;
      button.style.setProperty('--progress', progress.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const close = useCallback((returnFocus = false) => {
    setIsOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  return (
    <>
      <header className={clsx('header', { 'header--menu-open': isOpen })}>
        <a
          href="/#inicio"
          className="header__wordmark"
          aria-label={SITE.name}
          onClick={() => close()}
        >
          <Wordmark lockup="side" />
        </a>
        <button
          ref={buttonRef}
          type="button"
          className="header__menu-btn"
          aria-expanded={isOpen}
          aria-controls="main-nav"
          aria-label={isOpen ? NAV.closeMenu : NAV.openMenu}
          onClick={() => setIsOpen((open) => !open)}
        >
          <svg className="header__charge" viewBox="0 0 44 44" aria-hidden="true">
            <circle className="header__track" cx="22" cy="22" r="21" />
            <circle className="header__level" cx="22" cy="22" r="21" pathLength={1} />
          </svg>
          <span className="header__bars" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </header>
      <Menu open={isOpen} onClose={close} />
    </>
  );
}
