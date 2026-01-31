"use client";

import CalendarIcon from "@icons/calendar.svg";
import FacebookIcon from "@icons/social_media/facebook.svg";
import InstagramIcon from "@icons/social_media/instagram.svg";
import LinkedInIcon from "@icons/social_media/linkedin.svg";
import Link from "next/link";
import { Button } from "primereact/button";
import { useTranslation } from "react-i18next";

type Props = {
  className?: string;
};

export default function Footer({ className = "" }: Props) {
  const { t } = useTranslation();

  return (
    <footer className={`footer_landing ${className}`} id="contacto">
      <div className="footer_landing__container">
        {/* Hero Section */}
        <div className="footer_landing__hero">
          <div className="footer_landing__hero-content">
            <h2 className="footer_landing__hero-title">{t('footer.hero.title')}</h2>
            <p className="footer_landing__hero-subtitle">{t('footer.hero.subtitle')}</p>
            <Button className="footer_landing__hero__button">
              <CalendarIcon style={{ width: 30, height: 30, color: "white" }} />
              {t('footer.hero.button')}
            </Button>
          </div>
          <div className="footer_landing__hero-description">
            <p>{t('footer.hero.description1')}</p>
            <p>{t('footer.hero.description2')}</p>
          </div>
        </div>

        {/* Links Section */}
        <div className="footer_landing__links">
          <div className="footer_landing__links-section">
            <h3 className="footer_landing__links-title">{t('footer.sections.navigation')}</h3>
            <ul className="footer_landing__links-list">
              <li>
                <Link href="/" className="footer_landing__links-item">
                  {t('navigation.home')}
                </Link>
              </li>
              <li>
                <Link href="/projects" className="footer_landing__links-item">
                  {t('navigation.projects')}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="footer_landing__links-item">
                  {t('navigation.blog')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer_landing__links-section">
            <h3 className="footer_landing__links-title">{t('footer.sections.connect')}</h3>
            <ul className="footer_landing__links-list">
              <li>
                <a href="#" className="footer_landing__links-item">
                  <FacebookIcon style={{ width: "20px", height: "20px" }} />{" "}
                  {t('footer.social.facebook')}
                </a>
              </li>
              <li>
                <a href="#" className="footer_landing__links-item">
                  <InstagramIcon style={{ width: "20px", height: "20px", color: "white" }} />{" "}
                  {t('footer.social.instagram')}
                </a>
              </li>
              <li>
                <a href="#" className="footer_landing__links-item">
                  <LinkedInIcon style={{ width: "20px", height: "20px" }} />
                  {t('footer.social.linkedin')}
                </a>
              </li>
            </ul>
          </div>

          <div className="footer_landing__links-section">
            <h3 className="footer_landing__links-title">{t('footer.sections.contact')}</h3>
            <div className="footer_landing__contact-info">
              <p className="footer_landing__contact-email">{t('footer.contact.email')}</p>
              <p className="footer_landing__contact-location">{t('footer.contact.location')}</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer_landing__copyright">
          <p>{t('footer.copyright.design')}</p>
          <p>{t('footer.copyright.rights')}</p>
        </div>
      </div>
    </footer>
  );
}
