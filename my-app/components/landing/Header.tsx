"use client";

import CalendarIcon from "@icons/calendar.svg";
import FolderIcon from "@icons/folder.svg";
import HomeIcon from "@icons/home.svg";
import LayerIcon from "@icons/layers.svg";
import MenuIcon from "@icons/menu_book.svg";
import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "primereact/button";
import { useTranslation } from "react-i18next";
import useMediaQueryListener from "@/hooks/useMediaQuery";
import LanguageSwitcher from "@/shared/components/LanguageSwitcher";

type Props = {
  className?: string;
  isScrolled: boolean;
};

export default function Header({ className = "", isScrolled }: Props) {
  const { matches } = useMediaQueryListener('sm');
  const { t } = useTranslation();
  const currentPath = usePathname();

  if (isScrolled) {
    return (
      <div
        className={clsx("header_landing__movil", { "header_landing__movil--scrolled": isScrolled })}
      >
        <div className="header_landing__movil__container">
          <Link href="/" style={{ cursor: "pointer" }}>
            <HomeIcon
              style={{
                width: "20px",
                height: "20px",
                color: currentPath === "/" ? "var(--color-active)" : "var(--color)",
              }}
            />
          </Link>

          <Link href="/services" style={{ cursor: "pointer" }}>
            <LayerIcon
              style={{
                width: "20px",
                height: "20px",
                color: currentPath === "/services" ? "var(--color-active)" : "var(--color)",
              }}
            />
          </Link>
          <Link href="/projects" style={{ cursor: "pointer" }}>
            <FolderIcon
              style={{
                width: "20px",
                height: "20px",
                color: currentPath === "/projects" ? "var(--color-active)" : "var(--color)",
              }}
            />
          </Link>
          <Link href="/blog" style={{ cursor: "pointer" }}>
            <MenuIcon
              style={{
                width: "20px",
                height: "20px",
                color: currentPath === "/blog" ? "var(--color-active)" : "var(--color)",
              }}
            />
          </Link>
          <LanguageSwitcher />
        </div>
      </div>
    );
  }

  return (
    <div className={clsx("header_landing", className)}>
      <div className="header_landing__container">
        <Link className="header_landing__container__brand" href="/">
          <span className="header_landing__container__brand-text">{t('common.brand')}</span>
        </Link>

        <nav className="header_landing__container__navigation">
          {matches && (
            <>
              <Link
                className={`header_landing__container__navigation__link ${currentPath === '/' ? 'header_landing__container__navigation__link--active' : ''}`}
                href="/"
              >
                {t('navigation.home')}
              </Link>
              <Link
                className={`header_landing__container__navigation__link ${currentPath === '/services' ? 'header_landing__container__navigation__link--active' : ''}`}
                href="/services"
              >
                {t('navigation.services')}
              </Link>
              <Link
                className={`header_landing__container__navigation__link ${currentPath === '/projects' ? 'header_landing__container__navigation__link--active' : ''}`}
                href="/projects"
              >
                {t('navigation.projects')}
              </Link>
              <Link
                className={`header_landing__container__navigation__link ${currentPath === '/blog' ? 'header_landing__container__navigation__link--active' : ''}`}
                href="/blog"
              >
                {t('navigation.blog')}
              </Link>
            </>
          )}

          <Button outlined className="header_landing__container__navigation__contact">
            <CalendarIcon style={{ width: 30, height: 30, color: "white" }} />
            {t('navigation.contact')}
          </Button>
          <LanguageSwitcher />
        </nav>
      </div>
    </div>
  );
}
