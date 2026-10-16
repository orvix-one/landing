'use client';

import './styles.css';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { NAV, SITE } from '@/content/site';
import { buttonClass } from '@/shared/components/ui/Button';
import { Icon } from '@/shared/components/ui/Icon';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <header className={clsx('header', { 'header--scrolled': isScrolled || isOpen })}>
      <div className="header__pill">
        <a href="#inicio" className="header__logo" aria-label={SITE.name} onClick={close}>
          <Image
            src="/logo.png"
            alt=""
            width={36}
            height={36}
            className="header__logo-img"
            priority
          />
          <span className="header__logo-text">{SITE.name}</span>
        </a>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={isOpen}
          aria-controls="main-nav"
          aria-label={isOpen ? NAV.closeMenu : NAV.openMenu}
          onClick={() => setIsOpen((open) => !open)}
        >
          <Icon name={isOpen ? 'close' : 'menu'} size={24} />
        </button>

        <nav
          id="main-nav"
          className={clsx('header__nav', { 'header__nav--open': isOpen })}
          aria-label="Principal"
        >
          <ul className="header__links">
            {NAV.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="header__link" onClick={close}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={NAV.cta.href}
            className={buttonClass('primary', { small: true })}
            onClick={close}
          >
            {NAV.cta.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
