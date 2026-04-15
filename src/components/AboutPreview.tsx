import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const highlights = [
  "Denkt goed met je mee",
  "Denkt mee in elk budget",
  "Zegt eerlijk wat wel en niet kan",
  "Werkt netjes en geordend",
];

const AboutPreview = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-secondary/50">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image with accent frame */}
          <div
            className={`relative ${isVisible ? "animate-fade-in-left" : "opacity-0"}`}
          >
            <div className="absolute -inset-4 bg-accent/10 -z-10 hidden lg:block" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-accent/30 -z-10 hidden lg:block" />
            <div className="aspect-[4/3] overflow-hidden shadow-2xl">
              <img
                src={heroBg}
                alt="Vakmanschap van Bouwservice Dennis"
                className="w-full h-full object-cover"
                loading="lazy"
                width={1024}
                height={512}
              />
            </div>
          </div>

          <div
            className={isVisible ? "animate-fade-in-right" : "opacity-0"}
            style={{ animationDelay: "0.15s" }}
          >
            <p className="eyebrow text-accent mb-4">Wie is Dennis?</p>
            <h2 className="heading-lg text-foreground mb-6">
              Aannemer in hart en nieren
            </h2>
            <p className="body-lg text-muted-foreground mb-4">
              Dennis Visser is de eigenaar van Bouwservice Dennis. Mensen weten hem altijd te vinden. Of het voor timmerwerken is, een verbouwing, nieuwbouw, een aanbouw, een badkamer of het begeleiden van de bouw samen met jou, alles is mogelijk.
            </p>
            <p className="body-md text-muted-foreground mb-8">
              We hebben veel werken in Den Dungen maar ook in de dorpen eromheen zoals Berlicum, Middelrode, Rosmalen, Den Bosch en Vught. We denken graag mee!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-accent/15 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 text-accent" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{item}</span>
                </div>
              ))}
            </div>

            <Link
              to="/over-ons"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-accent tracking-wide hover:text-accent/80 transition-colors"
            >
              Lees het hele verhaal
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
