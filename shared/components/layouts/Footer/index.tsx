import './styles.css';

import { CONTACT, FOOTER, NAV, SITE } from '@/content/site';
import { Wordmark } from '@/shared/components/ui/Wordmark';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="/#inicio" className="footer__logo" aria-label={SITE.name}>
            <Wordmark lockup="above" />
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
          </ul>
        </div>
      </div>
      <p className="container footer__copy">
        © {new Date().getFullYear()} {SITE.name}. {FOOTER.rights}
      </p>
    </footer>
  );
}
