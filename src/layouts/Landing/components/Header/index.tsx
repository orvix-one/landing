import './styles.css';
import CalendarIcon from '@icons/calendar.svg';
import FolderIcon from '@icons/folder.svg';
import HomeIcon from '@icons/home.svg';
import LayerIcon from '@icons/layers.svg';
import MenuIcon from '@icons/menu_book.svg';
import clsx from 'clsx';
import { useTranslation } from 'react-i18next';
import useMediaQueryListener from '@/hooks/useMediaQuery';
import LanguageSwitcher from '@/shared/components/LanguageSwitcher';

type Props = {
  className?: string;
  isScrolled: boolean;
};

export default function Header({ className = '', isScrolled }: Props) {
  const { matches } = useMediaQueryListener('sm');
  const { t } = useTranslation();

  if (isScrolled) {
    return (
      <div
        className={clsx('header_landing__movil', { 'header_landing__movil--scrolled': isScrolled })}
      >
        <div className="header_landing__movil__container">
          <a href="/" style={{ cursor: 'pointer' }}>
            <HomeIcon style={{ width: '20px', height: '20px', color: 'black' }} />
          </a>
          <a href="/projects" style={{ cursor: 'pointer' }}>
            <FolderIcon style={{ width: '20px', height: '20px', color: 'black' }} />
          </a>
          <a href="/services" style={{ cursor: 'pointer' }}>
            <LayerIcon style={{ width: '20px', height: '20px', color: 'black' }} />
          </a>
          <a href="/blog" style={{ cursor: 'pointer' }}>
            <MenuIcon style={{ width: '20px', height: '20px', color: 'black' }} />
          </a>
          <LanguageSwitcher />
        </div>
      </div>
    );
  }

  return (
    <div className={'header_landing'}>
      <div className="header_landing__container">
        <a className="header_landing__container__brand" href="/">
          <span className="header_landing__container__brand-text">{t('common.brand')}</span>
        </a>

        <nav className="header_landing__container__navigation">
          {matches && (
            <>
              <a className="header_landing__container__navigation__link" href="/">
                {t('navigation.home')}
              </a>
              <a className="header_landing__container__navigation__link" href="/services">
                {t('navigation.services')}
              </a>
              <a className="header_landing__container__navigation__link" href="/projects">
                {t('navigation.projects')}
              </a>
              <a className="header_landing__container__navigation__link" href="/blog">
                {t('navigation.blog')}
              </a>
            </>
          )}

          <div className="header_landing__container__navigation__contact">
            <CalendarIcon style={{ width: 30, height: 30, color: 'white' }} />
            {t('navigation.contact')}
          </div>
          <LanguageSwitcher />
        </nav>
      </div>
    </div>
  );
}
