'use client';

import './styles.css';

import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import { useLayoutStore } from '@/shared/store/layout';

type Props = {
  className?: string;
};

export default function Footer({ className = '' }: Props) {
  const { t } = useTranslation();
  const isFooterVisible = useLayoutStore((state) => state.isFooterVisible);

  if (!isFooterVisible) {
    return null;
  }

  return (
    <footer className={`footer ${className}`}>
      <span className="footer__design">{t('footer.copyright.design')}</span>
      <Image src="/logo-mark-white.svg" alt="" width={40} height={40} className="footer__logo" />
      <span className="footer__location">{t('footer.contact.location')}</span>
    </footer>
  );
}
