import { useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Button } from 'primereact/button';
import './styles.css';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <div className="not-found">
      <div className="not-found__content">
        <h1 className="not-found__title">404</h1>
        <p className="not-found__message">¡Uy! Esta magia no existe</p>
        <Link to="/">
          <Button label="Volver al inicio" className="p-button-text" />
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
