import { Hammer, Home, Wrench, TreePine } from "lucide-react";
import CTASection from "@/components/CTASection";

const services = [
  {
    icon: Home,
    title: "Verbouwing",
    description:
      "Van kleine aanpassingen tot complete verbouwingen van woning of bedrijfspand, met duidelijke planning en strakke afwerking.",
  },
  {
    icon: Wrench,
    title: "Renovatie",
    description:
      "Wij vernieuwen badkamers, keukens en complete woningen met aandacht voor kwaliteit, comfort en detail.",
  },
  {
    icon: TreePine,
    title: "Onderhoud",
    description:
      "Preventief en periodiek onderhoud om uw pand veilig, netjes en in topconditie te houden.",
  },
  {
    icon: Hammer,
    title: "Timmerwerk",
    description:
      "Maatwerk timmerwerk voor kozijnen, afbouw en praktische oplossingen die perfect passen bij uw ruimte.",
  },
];

const Diensten = () => {
  return (
    <main className="pt-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="eyebrow mb-4">
              Diensten
            </p>
            <h1 className="heading-xl text-foreground mb-6">
              Helder vakwerk voor elk project
            </h1>
            <p className="body-lg text-muted-foreground">
              Bouwservice Dennis levert vier kernservices met duidelijke afspraken en betrouwbare uitvoering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-background border border-border/70 p-10"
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
