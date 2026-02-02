'use client';

import dynamic from 'next/dynamic';
import { ReactNode, useEffect, useState } from 'react';
import clsx from 'clsx';

const Header = dynamic(() => import('@/shared/components/layouts/Header'), { ssr: false });
const Footer = dynamic(() => import('@/shared/components/layouts/Footer'), { ssr: false });

type Props = {
  children: ReactNode;
};

export default function MainLayout({ children }: Props) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={clsx('layout')}>
      <div className="layout__gradient">
        <Header isScrolled={isScrolled} />
        <div
          className={clsx('layout__content', {
            'landing_layout__content--scrolled': isScrolled,
          })}
        >
          {children}
        </div>
      </div>
      <Footer />
    </div>
  );
}
