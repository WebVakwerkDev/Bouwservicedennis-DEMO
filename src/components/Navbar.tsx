import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Diensten", path: "/diensten" },
  { label: "Projecten", path: "/projecten" },
  { label: "Over ons", path: "/over-ons" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-3 leading-none text-foreground">
          <img
            src="/favicon-bsd-32.png"
            alt="Logo Bouwservice Dennis"
            className="h-9 w-9 rounded-sm border border-border/70 bg-background p-1"
            width={36}
            height={36}
          />
          <span className="flex flex-col">
            <span className="font-heading text-[1.05rem] font-semibold tracking-tight">Bouwservice Dennis</span>
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-muted-foreground mt-2">Veghel</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-sm font-semibold tracking-wide transition-colors hover:text-foreground ${
                location.pathname === item.path
                  ? "text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <Link
            to="/contact"
            className="inline-flex items-center justify-center h-10 px-5 bg-primary text-primary-foreground text-xs font-semibold tracking-[0.12em] uppercase hover:opacity-90 transition-opacity"
          >
            Contact opnemen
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

      {isOpen && (
        <div className="md:hidden bg-background border-b border-border/80">
          <div className="px-6 py-6 flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`text-base font-medium transition-colors ${
                  location.pathname === item.path
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center h-11 bg-primary text-primary-foreground text-xs font-semibold tracking-[0.12em] uppercase mt-2"
            >
              Contact opnemen
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
