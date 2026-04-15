import { Hammer, Home, Wrench, TreePine } from "lucide-react";
import CTASection from "@/components/CTASection";

const services = [
  {
    icon: Home,
    title: "Verbouwing",
    description:
      "Wilt u uw woning of bedrijfspand verbouwen? Wij verzorgen het complete traject van ontwerp tot oplevering. Of het nu gaat om een aanbouw, een extra verdieping of het samenvoegen van ruimtes — wij denken met u mee en zorgen voor een resultaat waar u trots op kunt zijn.",
  },
  {
    icon: Wrench,
    title: "Renovatie",
    description:
      "Een verouderde badkamer, keuken of gehele woning? Wij brengen uw pand weer helemaal bij de tijd. Met oog voor detail en kwaliteit zorgen wij ervoor dat uw renovatie precies wordt zoals u voor ogen heeft. We werken netjes en geordend, ook in bewoonde situaties.",
  },
  {
    icon: TreePine,
    title: "Onderhoud",
    description:
      "Regelmatig onderhoud voorkomt grote kosten op termijn. Van schilderwerk tot houtrot reparaties, van dakonderhoud tot voegwerk — wij houden uw pand in optimale staat. Vraag naar onze onderhoudscontracten voor zorgeloos woongenot.",
  },
  {
    icon: Hammer,
    title: "Timmerwerk",
    description:
      "Op maat gemaakt timmerwerk is ons specialisme. Denk aan dakkapellen, kozijnen, trappen, inbouwkasten of een volledig houten interieur. Elk project wordt met vakmanschap en precisie uitgevoerd, altijd afgestemd op uw wensen.",
  },
];

const Diensten = () => {
  return (
    <main className="pt-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-muted-foreground text-sm font-body font-medium tracking-widest uppercase mb-4">
              Diensten
            </p>
            <h1 className="heading-xl text-foreground mb-6">
              Wat wij voor u kunnen betekenen
            </h1>
            <p className="body-lg text-muted-foreground">
              Van verbouwing tot timmerwerk — wij bieden een breed scala aan bouwdiensten met persoonlijke aandacht en vakmanschap.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-secondary p-10 group"
              >
                <service.icon className="w-10 h-10 text-accent mb-6" strokeWidth={1.5} />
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
