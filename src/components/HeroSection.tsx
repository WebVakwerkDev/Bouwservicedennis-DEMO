import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center">
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Moderne renovatie door Bouwservice Dennis"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-primary/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-20">
        <div className="max-w-2xl">
          <p className="text-primary-foreground/80 text-sm font-body font-medium tracking-widest uppercase mb-6 animate-fade-in">
            Bouwservice Dennis — Veghel
          </p>
          <h1 className="heading-xl text-primary-foreground mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Vakmanschap met oog voor detail
          </h1>
          <p className="body-lg text-primary-foreground/80 mb-10 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Wij helpen u met uw droom(huis). Geen project is te groot of te klein. Van verbouwing tot nieuwbouw, wij maken het mogelijk.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-accent-foreground font-body font-medium text-sm tracking-wide hover:opacity-90 transition-opacity"
            >
              Contact opnemen
            </Link>
            <Link
              to="/projecten"
              className="inline-flex items-center justify-center px-8 py-4 border border-primary-foreground/30 text-primary-foreground font-body font-medium text-sm tracking-wide hover:bg-primary-foreground/10 transition-colors"
            >
              Bekijk projecten
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
