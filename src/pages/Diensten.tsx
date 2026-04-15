import { Home, Bath, PlusSquare, Hammer, Building2, HardHat } from "lucide-react";
import CTASection from "@/components/CTASection";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const services = [
  {
    icon: Home,
    title: "Verbouwing",
    description:
      "Van een nieuwe indeling tot een complete transformatie van je woning of bedrijfspand. Dennis denkt mee over de mogelijkheden en zorgt voor een strakke uitvoering met duidelijke planning.",
  },
  {
    icon: PlusSquare,
    title: "Aanbouw",
    description:
      "Meer ruimte nodig? Wij realiseren aanbouwen die naadloos aansluiten op je bestaande woning. Van ontwerp tot oplevering, met aandacht voor detail en een duurzaam resultaat.",
  },
  {
    icon: Building2,
    title: "Nieuwbouw",
    description:
      "Van fundament tot oplevering, samen bouwen wij je nieuwe woning of bedrijfspand. Je bepaalt hoe gek je het maakt, wij zorgen dat het er komt.",
  },
  {
    icon: Bath,
    title: "Badkamer",
    description:
      "Complete badkamerrenovaties met oog voor kwaliteit, comfort en een strak eindresultaat. Van tegels tot sanitair, alles onder één dak geregeld.",
  },
  {
    icon: Hammer,
    title: "Timmerwerk",
    description:
      "Maatwerk timmerwerk voor kozijnen, afbouw en praktische oplossingen die perfect passen bij je ruimte. Vakmanschap waar je op kunt bouwen.",
  },
  {
    icon: HardHat,
    title: "Bouwbegeleiding",
    description:
      "Liever zelf de regie houden? Dennis begeleidt je bouwproject, regelt de onderaannemers en houdt het overzicht. Jij bepaalt, wij ontzorgen.",
  },
];

const Diensten = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <main className="pt-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="eyebrow mb-4">Diensten</p>
            <h1 className="heading-xl text-foreground mb-6">
              Geen project is te groot of te gek
            </h1>
            <p className="body-lg text-muted-foreground">
              Of het nu gaat om een verbouwing, aanbouw, nieuwbouw of badkamerrenovatie, Dennis helpt je van eerste idee tot oplevering. Persoonlijk, vakkundig en altijd passend bij je budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8" ref={ref}>
            {services.map((service, i) => (
              <div
                key={service.title}
                className={`premium-card p-10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  isVisible ? "opacity-100 animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: isVisible ? `${i * 0.1}s` : "0s" }}
              >
                <service.icon className="w-10 h-10 text-accent mb-6" strokeWidth={1.8} />
                <h2 className="heading-md text-foreground mb-4">{service.title}</h2>
                <p className="body-md text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </main>
  );
};

export default Diensten;
