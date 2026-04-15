import project4 from "@/assets/project-4.jpg";
import { Check } from "lucide-react";
import CTASection from "@/components/CTASection";

const qualities = [
  "Denkt goed met u mee",
  "Denkt mee in elk budget",
  "Zegt eerlijk wat wel en niet kan",
  "Bespreekt de mogelijkheden",
  "Werkt netjes en geordend",
  "Werkt met kundige onderaannemers",
];

const OverOns = () => {
  return (
    <main className="pt-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-muted-foreground text-sm font-body font-medium tracking-widest uppercase mb-4">
                Over ons
              </p>
              <h1 className="heading-xl text-foreground mb-8">
                Bouwservice Dennis
              </h1>
              <div className="space-y-6">
                <p className="body-lg text-muted-foreground">
                  Dennis Visser is de eigenaar van Bouwservice Dennis. Aannemer in hart en nieren, met een afgeronde MBO opleiding bouwkunde en jarenlange ervaring in het vak.
                </p>
                <p className="body-md text-muted-foreground">
                  De afwisseling in de bouw vindt Dennis het allerleukste en hij gaat elke uitdaging graag aan. Of het nu gaat om timmerwerk, een verbouwing, nieuwbouw, een aanbouw of een badkamer — alles is mogelijk. We denken graag met u mee.
                </p>
                <p className="body-md text-muted-foreground">
                  Het fijne aan een bouwservice is dat u de regie zelf in handen kunt houden, maar dat Dennis helpt waar nodig. Ook is het mogelijk dat Dennis alles voor u regelt. Samenwerken in alle opzichten is belangrijk — precies zoals uw wens is.
                </p>
              </div>
            </div>

            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={project4}
                alt="Dennis aan het werk"
                className="w-full h-full object-cover"
                loading="lazy"
                width={800}
                height={600}
              />
            </div>
          </div>

          <div className="mt-20 bg-secondary p-10 md:p-16">
            <h2 className="heading-lg text-foreground mb-8">
              Waarom Bouwservice Dennis?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {qualities.map((q) => (
                <div key={q} className="flex items-center gap-3">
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
