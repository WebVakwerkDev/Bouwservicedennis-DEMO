import { Link } from "react-router-dom";
import { Hammer, Home, Wrench, TreePine } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Verbouwing",
    description: "Van kleine aanpassingen tot complete verbouwingen, met een strak en duurzaam eindresultaat.",
  },
  {
    icon: Wrench,
    title: "Renovatie",
    description: "Badkamer, keuken of volledige woningrenovatie met oog voor afwerking en detail.",
  },
  {
    icon: TreePine,
    title: "Onderhoud",
    description: "Preventief en planmatig onderhoud zodat uw pand veilig en representatief blijft.",
  },
  {
    icon: Hammer,
    title: "Timmerwerk",
    description: "Maatwerk timmerwerk voor kozijnen, afbouw en slimme oplossingen in huis of bedrijf.",
  },
];

const ServicesPreview = () => {
  return (
    <section className="section-padding bg-secondary/70">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="eyebrow mb-4">
            Diensten
          </p>
          <h2 className="heading-lg text-foreground">Praktisch, vakkundig en betrouwbaar</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-background border border-border/70 p-8"
            >
              <service.icon className="w-8 h-8 text-accent mb-6" strokeWidth={1.8} />
              <h3 className="heading-md text-foreground mb-3">{service.title}</h3>
              <p className="body-md text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/diensten"
            className="inline-flex items-center text-sm font-semibold text-foreground tracking-wide hover:text-accent transition-colors"
          >
            Meer over onze diensten →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
