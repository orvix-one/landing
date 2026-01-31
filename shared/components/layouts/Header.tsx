"use client";

import CalendarIcon from "@icons/calendar.svg";
import MenuIcon from "@icons/menu_book.svg";
import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "primereact/button";
import { useTranslation } from "react-i18next";
import useMediaQueryListener from "@/shared/hooks/useMediaQuery";
import LanguageSwitcher from "@/shared/components/LanguageSwitcher";
import { useLayoutStore } from "@/shared/store/layout";

type Props = {
  className?: string;
  isScrolled: boolean;
};

export default function Header({ className = "", isScrolled }: Props) {
  const { matches } = useMediaQueryListener('sm');
  const { t } = useTranslation();
  const currentPath = usePathname();
  const isHeaderVisible = useLayoutStore((state) => state.isHeaderVisible);

  if (!isHeaderVisible) {
    return null;
  }

  if (isScrolled) {
    return (
      <div
        className={clsx("header_landing__movil", { "header_landing__movil--scrolled": isScrolled })}
      >
        <div className="header_landing__movil__container">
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
