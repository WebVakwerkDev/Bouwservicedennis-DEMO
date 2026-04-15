import { Link } from "react-router-dom";
import { Home, Bath, PlusSquare, Hammer, Building2, HardHat, ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const services = [
  {
    icon: Home,
    title: "Verbouwing",
    description: "Van een nieuwe indeling tot een complete transformatie. Wij maken van je woning precies wat je voor ogen hebt.",
  },
  {
    icon: PlusSquare,
    title: "Aanbouw",
    description: "Meer ruimte nodig? Een aanbouw die naadloos aansluit op je woning, slim ontworpen en strak gebouwd.",
  },
  {
    icon: Building2,
    title: "Nieuwbouw",
    description: "Van fundament tot oplevering. Samen bouwen we je droomhuis. Je kunt het zo gek maken als je zelf wilt!",
  },
  {
    icon: Bath,
    title: "Badkamer",
    description: "Van tegels tot sanitair, alles onder één dak geregeld. Je droombadkamer, vakkundig gerealiseerd.",
  },
  {
    icon: Hammer,
    title: "Timmerwerk",
    description: "Kozijnen, afbouw en maatwerk. Ambachtelijk timmerwerk voor in en om het huis.",
  },
  {
    icon: HardHat,
    title: "Bouwbegeleiding",
    description: "Liever zelf de regie? Dennis begeleidt je bouwproject en regelt wat nodig is. Jij bepaalt, wij ontzorgen.",
  },
];

const ServicesPreview = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="diensten" className="section-padding bg-secondary/70 subtle-grid relative overflow-hidden">
      <div className="absolute -right-20 -top-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative" ref={ref}>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="eyebrow text-accent mb-4">Onze diensten</p>
          <h2 className="heading-lg text-foreground mb-4">
            Alles voor je bouwproject onder één dak
          </h2>
          <p className="body-md text-muted-foreground">
            Of het nu gaat om een kleine klus of een groot project, wij kunnen eigenlijk overal mee helpen en mee denken.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`group premium-card p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:border-accent/30 ${
                isVisible ? "opacity-100 animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: isVisible ? `${i * 0.08}s` : "0s" }}
            >
              <div className="w-14 h-14 bg-accent/10 flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-accent group-hover:shadow-lg group-hover:shadow-accent/20">
                <service.icon
                  className="w-7 h-7 text-accent transition-colors duration-300 group-hover:text-white"
                  strokeWidth={1.8}
                />
              </div>
              <h3 className="heading-md text-foreground mb-3">{service.title}</h3>
              <p className="body-md text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            to="/diensten"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground tracking-wide hover:text-accent transition-colors"
          >
            Bekijk alle diensten
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
