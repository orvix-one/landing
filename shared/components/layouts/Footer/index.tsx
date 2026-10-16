import './styles.css';

import Image from 'next/image';
import { CONTACT, FOOTER, NAV, SITE } from '@/content/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#inicio" className="footer__logo" aria-label={SITE.name}>
            <Image src="/logo.png" alt="" width={32} height={32} />
            <span>{SITE.name}</span>
          </a>
          <p className="footer__tagline">{SITE.tagline}</p>
        </div>

        <nav aria-label={FOOTER.navTitle}>
          <h2 className="footer__title">{FOOTER.navTitle}</h2>
          <ul className="footer__list">
            {NAV.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="footer__link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer__title">{FOOTER.contactTitle}</h2>
          <ul className="footer__list">
            <li>
              <a href={`mailto:${CONTACT.email}`} className="footer__link">
                {CONTACT.email}
              </a>
            </li>
            <li>{CONTACT.whatsapp}</li>
            <li>{CONTACT.location}</li>
            {CONTACT.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  className="footer__link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="container footer__copy">
        © {new Date().getFullYear()} {SITE.name}. {FOOTER.rights}
      </p>
    </footer>
  );
}
