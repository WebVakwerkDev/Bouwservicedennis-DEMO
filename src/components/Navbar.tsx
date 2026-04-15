import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Diensten", path: "/diensten" },
  { label: "Projecten", path: "/projecten" },
  { label: "Over ons", path: "/over-ons" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-background/95 backdrop-blur-xl border-b border-border/80 ${
        isScrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-[4.5rem]">
        <Link to="/" className="flex items-center gap-3 leading-none group">
          <img
            src="/logo-bsd.png"
            alt="Logo Bouwservice Dennis"
            className="h-16 w-auto transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-sm font-semibold tracking-wide transition-colors hover:text-accent relative ${
                location.pathname === item.path
                  ? "text-foreground after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-accent"
                  : "text-muted-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <a
            href="tel:0611358303"
            className="hidden lg:inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <Phone size={14} />
            06 1135 8303
          </a>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center h-10 px-6 bg-accent text-accent-foreground text-xs font-semibold tracking-[0.12em] uppercase hover:bg-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent/25"
          >
            Gratis advies
          </Link>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-foreground"
          aria-label="Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div
        className={`md:hidden bg-background/98 backdrop-blur-xl border-b border-border/80 overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-4">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={`text-base font-medium transition-colors ${
                location.pathname === item.path
                  ? "text-accent"
                  : "text-muted-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="tel:0611358303"
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <Phone size={14} />
            06 1135 8303
          </a>
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="inline-flex items-center justify-center h-11 bg-accent text-accent-foreground text-xs font-semibold tracking-[0.12em] uppercase mt-2"
          >
            Gratis advies
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
