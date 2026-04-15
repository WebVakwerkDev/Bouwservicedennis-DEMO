import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const CTASection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      ref={ref}
      id="contact"
      className="px-6 md:px-12 lg:px-20 py-20 md:py-24 bg-accent relative overflow-hidden"
    >
      {/* Decorative shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div
        className={`max-w-3xl mx-auto text-center relative ${
          isVisible ? "animate-fade-in-up" : "opacity-0"
        }`}
      >
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6 leading-tight">
          Bouwplannen? Laten we kennismaken.
        </h2>
        <p className="text-lg md:text-xl text-white/85 mb-10 max-w-xl mx-auto leading-relaxed font-body">
          Heb je een bouwvraag en wil je dat wij iets kunnen betekenen? Schroom niet om te contacteren.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/contact"
            className="group inline-flex items-center justify-center gap-3 px-8 h-14 bg-white text-foreground text-sm font-bold tracking-[0.1em] uppercase hover:bg-white/90 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
          >
            Plan een gesprek
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <a
            href="tel:0611358303"
            className="group inline-flex items-center justify-center gap-3 px-8 h-14 border-2 border-white/40 text-white text-sm font-bold tracking-[0.1em] uppercase hover:bg-white/10 hover:border-white/60 transition-all duration-300"
          >
            <Phone size={16} />
            06 1135 8303
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
