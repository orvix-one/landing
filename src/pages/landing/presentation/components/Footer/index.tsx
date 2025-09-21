import './styles.css';
import CalendarIcon from '@icons/calendar.svg';
import FacebookIcon from '@icons/social_media/facebook.svg';
import InstagramIcon from '@icons/social_media/instagram.svg';
import LinkedInIcon from '@icons/social_media/linkedin.svg';
import { Button } from 'primereact/button';

type Props = {
  className?: string;
};

export default function Footer({ className = '' }: Props) {
  return (
    <footer className={`footer_landing ${className}`}>
      <div className="footer_landing__container">
        {/* Hero Section */}
        <div className="footer_landing__hero">
          <div className="footer_landing__hero-content">
            <h2 className="footer_landing__hero-title">Descubre cómo podemos ayudarte.</h2>
            <p className="footer_landing__hero-subtitle">Contáctanos hoy.</p>
            <Button className="footer_landing__hero__button">
              <CalendarIcon style={{ width: 30, height: 30, color: 'white' }} />
              Contáctanos
            </Button>
          </div>
          <div className="footer_landing__hero-description">
            <p>Colaboramos con marcas y personas ambiciosas en todo el mundo.</p>
            <p>
              Contáctanos para saber más sobre experiencias digitales para llegar y conectar con tus
              clientes y audiencias.
            </p>
          </div>
        </div>

        {/* Links Section */}
        <div className="footer_landing__links">
          <div className="footer_landing__links-section">
            <h3 className="footer_landing__links-title">NAVEGACIÓN</h3>
            <ul className="footer_landing__links-list">
              <li>
                <a href="/" className="footer_landing__links-item">
                  Inicio
                </a>
              </li>
              <li>
                <a href="/projects" className="footer_landing__links-item">
                  Proyectos
                </a>
              </li>
              <li>
                <a href="/blog" className="footer_landing__links-item">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div className="footer_landing__links-section">
            <h3 className="footer_landing__links-title">CONECTAR</h3>
            <ul className="footer_landing__links-list">
              <li>
                <a href="#" className="footer_landing__links-item">
                  <FacebookIcon style={{ width: '20px', height: '20px' }} /> Facebook
                </a>
              </li>
              <li>
                <a href="#" className="footer_landing__links-item">
                  <InstagramIcon style={{ width: '20px', height: '20px', color: 'white' }} />{' '}
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="footer_landing__links-item">
                  <LinkedInIcon style={{ width: '20px', height: '20px' }} />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <div className="footer_landing__links-section">
            <h3 className="footer_landing__links-title">CONTACTO</h3>
            <div className="footer_landing__contact-info">
              <p className="footer_landing__contact-email">operations@boring.lat</p>
              <p className="footer_landing__contact-location">Cochabamba, Bolivia</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer_landing__copyright">
          <p>Diseño por Boring Ventures</p>
          <p>© 2025 Boring Ventures. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
