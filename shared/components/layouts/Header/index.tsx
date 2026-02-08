'use client';

import './styles.css';

import Image from 'next/image';
import Link from 'next/link';
import CalendarIcon from '@icons/calendar.svg';
import clsx from 'clsx';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '@/shared/components/LanguageSwitcher';
import { useLayoutStore } from '@/shared/store/layout';

type Props = {
  className?: string;
  isScrolled: boolean;
};

function NavLinks({ className = '' }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <>
      <Link className={clsx('header__nav-link', className)} href="/#marketing-automation">
        {t('navigation.marketingAutomation')}
      </Link>
      <Link
        className={clsx('header__nav-link', 'header__nav-link--contact', className)}
        href="https://wa.me/59165510510"
        target="_blank"
        rel="noopener noreferrer"
      >
        <CalendarIcon className="header__nav-icon" aria-hidden />
        {t('footer.hero.button')}
      </Link>
      <LanguageSwitcher className="header__lang" />
    </>
  );
}

export default function Header({ className = '', isScrolled }: Props) {
  const { t } = useTranslation();
  const isHeaderVisible = useLayoutStore((state) => state.isHeaderVisible);

  if (!isHeaderVisible) {
    return null;
  }

  if (isScrolled) {
    return (
      <div
        className={clsx('header__movil', {
          'header__movil--scrolled': isScrolled,
        })}
      >
        <div className="header__movil__container">
          <NavLinks />
        </div>
      </div>
    );
  }

  return (
    <div className={clsx('header', 'header--minimal', className)}>
      <div className="header__container">
        <Link className="header__logo-link" href="/" aria-label={t('common.brand')}>
          <Image src="/logo.png" alt="" width={56} height={56} className="header__logo" priority />
        </Link>
        <nav className="header__nav" aria-label="Main">
          <NavLinks />
        </nav>
      </div>
    </div>
  );
}
