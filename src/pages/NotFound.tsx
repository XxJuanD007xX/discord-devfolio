import { useLocation, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Compass } from 'lucide-react';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.warn('404: Ruta no encontrada:', location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="discord-card p-8 max-w-md w-full text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-primary/15 text-primary flex items-center justify-center mx-auto">
          <Compass className="w-7 h-7" aria-hidden="true" />
        </div>
        <h1 className="text-4xl font-extrabold text-foreground tabular-nums">404</h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Este canal no existe o fue movido a otro servidor.
        </p>
        <Link
          to="/"
          className="pressable inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Volver al portafolio
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
