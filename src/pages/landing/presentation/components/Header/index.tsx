import './styles.css';
import { useEffect, useState } from 'react';
import CalendarIcon from '@icons/calendar.svg';
import FolderIcon from '@icons/folder.svg';
import HomeIcon from '@icons/home.svg';
import LayerIcon from '@icons/layers.svg';
import MenuIcon from '@icons/menu_book.svg';
import clsx from 'clsx';
import useMediaQueryListener from '@/hooks/useMediaQuery';

type Props = {
  className?: string;
};

export default function Header({ className = '' }: Props) {
  const { matches } = useMediaQueryListener('sm');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isScrolled) {
    return (
      <div
        className={clsx('header_landing__movil', { 'header_landing__movil--scrolled': isScrolled })}
      >
        <div className="header_landing__movil__container">
          <HomeIcon style={{ width: '50px', height: '20px', color: 'black' }} />
          <FolderIcon style={{ width: '50px', height: '20px', color: 'black' }} />
          <LayerIcon style={{ width: '20px', height: '20px', color: 'black' }} />
          <MenuIcon style={{ width: '20px', height: '20px', color: 'black' }} />
        </div>
      </div>
    );
  }

  return (
    <div className={`header_landing ${className}`}>
      <div className="header_landing__container">
        <a className="header_landing__container__brand" href="/">
          <span className="header_landing__container__brand-text">BORING</span>
        </a>

        <nav className="header_landing__container__navigation">
          {matches && (
            <>
              <a className="header_landing__container__navigation__link" href="/">
                Inicio
              </a>
              <a className="header_landing__container__navigation__link" href="/services">
                Servicios
              </a>
              <a className="header_landing__container__navigation__link" href="/projects">
                Proyectos
              </a>
              <a className="header_landing__container__navigation__link" href="/blog">
                Blog
              </a>
            </>
          )}

          <div className="header_landing__container__navigation__contact">
            <CalendarIcon style={{ width: 30, height: 30, color: 'white' }} />
            <button>Contactanos</button>
          </div>
        </nav>
      </div>
    </div>
  );
}
