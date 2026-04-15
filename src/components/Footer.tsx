import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[linear-gradient(180deg,rgba(26,33,40,0.98)_0%,rgba(23,29,35,0.98)_100%)] text-primary-foreground border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <img
              src="/logo-bsd.png"
              alt="Bouwservice Dennis logo"
              className="h-16 w-auto mb-4 brightness-0 invert opacity-90"
            />
            <p className="text-primary-foreground/60 text-sm max-w-xs italic">
              Bouw jij samen met Dennis?
            </p>
          </div>

          <div>
            <h4 className="font-heading text-lg font-medium mb-4">Navigatie</h4>
            <div className="flex flex-col gap-2">
              {["Home", "Diensten", "Projecten", "Over ons", "Contact"].map(
                (item) => (
                  <Link
                    key={item}
                    to={
                      item === "Home"
                        ? "/"
                        : `/${item.toLowerCase().replace(" ", "-")}`
                    }
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {item}
                  </Link>
                )
              )}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg font-medium mb-4">Contact</h4>
            <div className="flex flex-col gap-3">
              <a
                href="tel:0611358303"
                className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
              >
                <Phone size={16} />
                06 1135 8303
              </a>
              <a
                href="mailto:info@bouwservicedennis.nl"
                className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
              >
                <Mail size={16} />
                info@bouwservicedennis.nl
              </a>
              <div className="flex items-center gap-3 text-primary-foreground/70 text-sm">
                <MapPin size={16} />
                Litserstraat 80, Den Dungen
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-10 pt-6 text-center">
          <p className="text-primary-foreground/50 text-sm">
            &copy; {new Date().getFullYear()} Bouwservice Dennis. Alle rechten voorbehouden.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
