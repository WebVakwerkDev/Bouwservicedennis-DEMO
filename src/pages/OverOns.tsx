import teamBouw from "@/assets/team-bouw.jpg";
import { Check } from "lucide-react";
import CTASection from "@/components/CTASection";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const qualities = [
  "Dennis denkt goed met je mee",
  "Denkt mee in elk budget",
  "Zegt eerlijk wat wel en niet kan",
  "Bespreekt de mogelijkheden",
  "Werkt netjes en geordend",
  "Werkt met fijne kundige onderaannemers",
  "Neemt de tijd",
];

const OverOns = () => {
  const { ref: qualitiesRef, isVisible: qualitiesVisible } = useScrollAnimation();

  return (
    <main className="pt-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="eyebrow mb-4">Wie is Dennis?</p>
              <h1 className="heading-xl text-foreground mb-8">
                Waar is alles begonnen
              </h1>
              <div className="space-y-6">
                <p className="body-lg text-muted-foreground">
                  Dennis heeft de opleiding MBO bouwkunde afgerond. Daarna een aantal fijne jaren gehad bij een baas in Sint-Michielsgestel. Toen kwam het ondernemen op zijn pad en is dit met beide handen aan gaan pakken!
                </p>
                <p className="body-md text-muted-foreground">
                  De afwisseling in de bouw vindt Dennis het allerleukste en gaat een uitdaging graag aan. Zo leuk om te zien hoe een huis opknapt als Dennis is geweest.
                </p>
                <p className="body-md text-muted-foreground">
                  Dennis Visser is de eigenaar van Bouwservice Dennis. Aannemer in hart en nieren. Mensen weten hem altijd te vinden. Of het voor timmerwerken is, een verbouwing, nieuwbouw, een aanbouw, een badkamer of het begeleiden van de bouw samen met jou, alles is mogelijk. We denken graag met je mee!
                </p>
                <p className="body-md text-muted-foreground">
                  We hebben veel werken in Den Dungen maar ook in de dorpen eromheen zoals Berlicum, Middelrode, Rosmalen, Den Bosch, Vught.
                </p>
              </div>
            </div>

            <div className="aspect-[4/3] overflow-hidden border border-border/70">
              <img
                src={teamBouw}
                alt="Bouwservice Dennis aan het werk met blauwdruk"
                className="w-full h-full object-cover"
                loading="lazy"
                width={1024}
                height={512}
              />
            </div>
          </div>

          <div
            ref={qualitiesRef}
            className="mt-20 bg-secondary/70 border border-border/70 p-10 md:p-16"
          >
            <h2 className="heading-lg text-foreground mb-8">
              Waarom Bouwservice Dennis?
            </h2>
            <p className="body-lg text-muted-foreground mb-8">
              Het fijne aan een bouwservice is dat je de regie zelf in handen kan houden maar dat Dennis helpt waar kan. Ook is het mogelijk dat je juist Dennis alles laat regelen. Wij vinden samenwerken in alle opzichten belangrijk. Samenwerken met jouw als klant en precies zoals jouw wens is.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {qualities.map((q, i) => (
                <div
                  key={q}
                  className={`flex items-center gap-3 ${
                    qualitiesVisible ? "animate-fade-in-up" : "opacity-0"
                  }`}
                  style={{ animationDelay: qualitiesVisible ? `${i * 0.08}s` : "0s" }}
                >
                  <Check className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="body-md text-foreground">{q}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTASection />
    </main>
  );
};

export default OverOns;
