import './styles.css';
import { CONTACT, CONTACT_SECTION, whatsappUrl } from '@/content/site';
import { Icon } from '@/shared/components/ui/Icon';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';
import { ContactForm } from './ContactForm';

export function Contact() {
  const { channels } = CONTACT_SECTION;

  return (
    <section id="contacto" className="section contact" aria-labelledby="contacto-title">
      <div className="container">
        <SectionHeader
          id="contacto-title"
          eyebrow={CONTACT_SECTION.eyebrow}
          title={CONTACT_SECTION.title}
          subtitle={CONTACT_SECTION.subtitle}
        />
        <div className="contact__layout">
          <ContactForm />
          <ul className="contact__channels">
            <li>
              <a
                href={whatsappUrl()}
                className="contact__channel"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" size={22} className="contact__icon" />
                <span>
                  <span className="contact__channel-label">{channels.whatsapp}</span>
                  <span className="contact__channel-value">{CONTACT.whatsapp}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="contact__channel">
                <Icon name="mail" size={22} className="contact__icon" />
                <span>
                  <span className="contact__channel-label">{channels.email}</span>
                  <span className="contact__channel-value">{CONTACT.email}</span>
                </span>
              </a>
            </li>
            <li className="contact__channel">
              <Icon name="pin" size={22} className="contact__icon" />
              <span>
                <span className="contact__channel-label">{channels.location}</span>
                <span className="contact__channel-value">{CONTACT.location}</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
