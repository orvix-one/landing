import './styles.css';
import CalendarIcon from '@icons/calendar.svg';
type Props = {
  className?: string;
};

export default function Header({ className = '' }: Props) {
  return (
    <div className={`header_landing ${className}`}>
      <div className="header_landing__container">
        <a className="header_landing__container__brand" href="/">
          <span className="header_landing__container__brand-text">BORING</span>
        </a>

        <nav className="header_landing__container__navigation">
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

          <div className='header_landing__container__navigation__contact'>
            <CalendarIcon style={{ width: 30, height: 30,color:'white' }}/>
            <button>Contactanos</button>
          </div>
        </nav>

        

         
      </div>
    </div>
  );
}
