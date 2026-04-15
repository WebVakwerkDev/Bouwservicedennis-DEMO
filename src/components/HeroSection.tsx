import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Parallax background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Bouwproject van Bouwservice Dennis in Den Dungen"
          className="w-full h-[120%] object-cover will-change-transform"
          style={{ transform: `translateY(${scrollY * 0.35}px)` }}
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
      </div>

      {/* Decorative accent line */}
      <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-transparent via-accent to-transparent opacity-60" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-32 pb-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/15 mb-8 animate-fade-in">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="text-xs font-semibold tracking-[0.18em] uppercase text-white/90">
              Aannemer in Den Dungen e.o.
            </span>
          </div>

          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-8 leading-[1.05] tracking-tight animate-fade-in"
            style={{ animationDelay: "0.15s" }}
          >
            Bouw jij samen
            <br />
            <span className="text-[hsl(35,70%,60%)]">met Dennis?</span>
          </h1>

          <p
            className="text-lg md:text-xl text-white/80 mb-12 max-w-xl leading-relaxed font-body animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            Wij helpen je met je droom(huis). Geen project is te groot of te gek.
            Laat ons je informeren over de mogelijkheden.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 animate-fade-in"
            style={{ animationDelay: "0.45s" }}
          >
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-3 px-8 h-14 bg-accent text-accent-foreground text-sm font-bold tracking-[0.1em] uppercase hover:bg-accent/90 transition-all duration-300 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5"
            >
              Gratis adviesgesprek
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <a
              href="#projecten"
              className="group inline-flex items-center justify-center gap-3 px-8 h-14 border-2 border-white/30 text-white text-sm font-bold tracking-[0.1em] uppercase hover:bg-white/10 hover:border-white/50 transition-all duration-300 backdrop-blur-sm"
            >
              Bekijk ons werk
            </a>
          </div>
        </div>

        {/* Location bar */}
        <div
          className="mt-20 flex items-center gap-4 animate-fade-in"
          style={{ animationDelay: "0.6s" }}
        >
          <div className="border-l-2 border-accent/60 pl-4">
            <p className="text-sm text-white/80 font-medium">
              Actief in Den Dungen, Berlicum, Middelrode, Rosmalen, Den Bosch en Vught
            </p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
