import { Link } from "react-router-dom";
import { Hammer, Home, Wrench, TreePine } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Verbouwing",
    description: "Complete verbouwingen van woningen en bedrijfspanden, van ontwerp tot oplevering.",
  },
  {
    icon: Wrench,
    title: "Renovatie",
    description: "Uw woning weer als nieuw. Badkamer, keuken of volledige renovatie.",
  },
  {
    icon: TreePine,
    title: "Onderhoud",
    description: "Periodiek en preventief onderhoud om uw pand in topconditie te houden.",
  },
  {
    icon: Hammer,
    title: "Timmerwerk",
    description: "Op maat gemaakt timmerwerk met oog voor detail en kwaliteit.",
  },
];

const ServicesPreview = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-muted-foreground text-sm font-body font-medium tracking-widest uppercase mb-4">
            Wat wij doen
          </p>
          <h2 className="heading-lg text-foreground">Onze diensten</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-background p-8 group hover:shadow-lg transition-shadow duration-300"
            >
              <service.icon className="w-8 h-8 text-accent mb-6" strokeWidth={1.5} />
              <h3 className="heading-md text-foreground mb-3">{service.title}</h3>
              <p className="body-md text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/diensten"
            className="inline-flex items-center text-sm font-body font-medium text-foreground tracking-wide hover:text-accent transition-colors"
          >
            Meer over onze diensten →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
