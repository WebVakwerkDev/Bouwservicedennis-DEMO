import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowRight } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center px-6">
        <p className="eyebrow mb-4">Pagina niet gevonden</p>
        <h1 className="heading-xl text-foreground mb-6">404</h1>
        <p className="body-lg text-muted-foreground mb-10 max-w-md mx-auto">
          Deze pagina bestaat niet of is verplaatst. Ga terug naar de homepage.
        </p>
        <Link
          to="/"
          className="group inline-flex items-center justify-center gap-3 px-8 h-14 bg-accent text-accent-foreground text-sm font-bold tracking-[0.1em] uppercase hover:bg-accent/90 transition-all duration-300"
        >
          Naar de homepage
          <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
