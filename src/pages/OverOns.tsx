import project4 from "@/assets/project-4.jpg";
import { Check } from "lucide-react";
import CTASection from "@/components/CTASection";

const qualities = [
  "Heldere communicatie en planning",
  "Vakmanschap met oog voor detail",
  "Eerlijke adviezen en haalbare oplossingen",
  "Netjes werken op locatie",
  "Flexibel in kleine en grote projecten",
  "Betrouwbaar netwerk van vakmensen",
];

const OverOns = () => {
  return (
    <main className="pt-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="eyebrow mb-4">
                Over ons
              </p>
              <h1 className="heading-xl text-foreground mb-8">
                Bouwservice Dennis
              </h1>
              <div className="space-y-6">
                <p className="body-lg text-muted-foreground">
                  Bouwservice Dennis is een persoonlijk bouwbedrijf uit Veghel met jaren praktijkervaring in renovatie en verbouwing.
                </p>
                <p className="body-md text-muted-foreground">
                  We combineren vakmanschap met duidelijke afspraken, zodat u precies weet waar u aan toe bent tijdens het hele traject.
                </p>
                <p className="body-md text-muted-foreground">
                  Of het nu gaat om timmerwerk, onderhoud of een complete verbouwing: wij leveren betrouwbaar werk dat past bij uw wensen en budget.
                </p>
              </div>
            </div>

            <div className="aspect-[4/3] overflow-hidden border border-border/70">
              <img
                src={project4}
                alt="Bouwservice Dennis in uitvoering"
                className="w-full h-full object-cover"
                loading="lazy"
                width={800}
                height={600}
              />
            </div>
          </div>

          <div className="mt-20 bg-secondary/70 border border-border/70 p-10 md:p-16">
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
