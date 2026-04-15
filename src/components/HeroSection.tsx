import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Bouwproject van Bouwservice Dennis in Veghel"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(18,22,27,0.76)_12%,rgba(18,22,27,0.35)_58%,rgba(18,22,27,0.15)_100%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="max-w-3xl">
          <p className="eyebrow text-primary-foreground/80 mb-6 animate-fade-in">
            Bouwbedrijf in Veghel
          </p>
          <h1 className="heading-xl text-primary-foreground mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Strak gebouwd, professioneel opgeleverd.
          </h1>
          <p className="body-lg text-primary-foreground/85 mb-10 max-w-2xl animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Bouwservice Dennis realiseert verbouwingen, renovaties, onderhoud en timmerwerk voor woningen en bedrijfspanden. Betrouwbaar vakmanschap met heldere afspraken.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 h-12 bg-accent text-accent-foreground text-xs font-semibold tracking-[0.14em] uppercase hover:opacity-90 transition-opacity"
            >
              Contact opnemen
            </Link>
            <Link
              to="/projecten"
              className="inline-flex items-center justify-center px-8 h-12 border border-primary-foreground/40 text-primary-foreground text-xs font-semibold tracking-[0.14em] uppercase hover:bg-primary-foreground/10 transition-colors"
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
