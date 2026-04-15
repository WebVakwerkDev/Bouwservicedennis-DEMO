import { MessageSquare, FileText, Hammer, CheckCircle2 } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const steps = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Langskomen & opmeten",
    description: "We komen bij je langs voor een eerste gesprek en meten dan alles meteen op. Vrijblijvend en zonder verplichtingen.",
  },
  {
    icon: FileText,
    step: "02",
    title: "Offerte met uitleg",
    description: "Je ontvangt een offerte met de kosten en een duidelijke uitleg hiervan. Je beslist daarna of het bij jullie past.",
  },
  {
    icon: CheckCircle2,
    step: "03",
    title: "Afspraken & planning",
    description: "We sturen de laatste afspraken via de mail en kiezen samen een startdatum die jullie uitkomt.",
  },
  {
    icon: Hammer,
    step: "04",
    title: "Aan de slag",
    description: "Je kunt het zo gek maken als je zelf wil! Netjes, geordend en met oog voor jullie wensen.",
  },
];

const WorkProcess = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-secondary/70 subtle-grid relative overflow-hidden">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/3 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative" ref={ref}>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="eyebrow text-accent mb-4">Werkwijze</p>
          <h2 className="heading-lg text-foreground mb-4">
            In 4 stappen van idee naar resultaat
          </h2>
          <p className="body-md text-muted-foreground">
            Helder, persoonlijk en zonder gedoe. Zo werkt Dennis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-[2px] bg-gradient-to-r from-accent/20 via-accent/40 to-accent/20" />

          {steps.map((s, i) => (
            <div
              key={s.step}
              className={`relative text-center ${
                isVisible ? "opacity-100 animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: isVisible ? `${i * 0.15}s` : "0s" }}
            >
              <div className="relative inline-flex items-center justify-center w-24 h-24 mb-6">
                <div className="absolute inset-0 bg-accent/8 rounded-full" />
                <div className="absolute inset-2 bg-accent/12 rounded-full" />
                <div className="relative w-16 h-16 bg-background border-2 border-accent/30 rounded-full flex items-center justify-center shadow-lg shadow-accent/10">
                  <s.icon className="w-7 h-7 text-accent" strokeWidth={1.8} />
                </div>
              </div>

              <span className="inline-block text-[11px] font-bold tracking-[0.25em] uppercase text-accent bg-accent/8 px-3 py-1 mb-3">
                Stap {s.step}
              </span>
              <h3 className="heading-md text-foreground mb-3">{s.title}</h3>
              <p className="body-md text-muted-foreground max-w-xs mx-auto">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkProcess;
