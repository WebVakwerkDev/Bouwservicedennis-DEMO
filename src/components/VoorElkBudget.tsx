import { Link } from "react-router-dom";
import { ArrowRight, Wallet, Lightbulb, Handshake } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const points = [
  {
    icon: Wallet,
    title: "Meedenken met je budget",
    text: "Is het ene toch net iets te duur? Dan zoeken we samen naar een oplossing die wél past.",
  },
  {
    icon: Lightbulb,
    title: "Stap voor stap",
    text: "Soms kun je kiezen om eerst het ene te doen en later het andere. Door te beginnen kom je vaak op nieuwe ideeën.",
  },
  {
    icon: Handshake,
    title: "Samen een plan maken",
    text: "We bespreken alles en maken dan een plan samen met jou. Eerlijk, open en zonder verplichtingen.",
  },
];

const VoorElkBudget = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-[linear-gradient(135deg,rgba(27,34,41,0.97)_0%,rgba(36,44,52,0.97)_100%)] text-primary-foreground relative overflow-hidden">
      <div className="absolute -right-20 -top-20 w-96 h-96 bg-accent/8 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative" ref={ref}>
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="eyebrow text-accent mb-4">Betaalbaar vakwerk</p>
          <h2 className="heading-lg text-primary-foreground mb-4">
            Voor elk budget
          </h2>
          <p className="body-lg text-primary-foreground/75">
            Ja, we weten allemaal dat alles erg duur is op het moment. Wij zoeken altijd naar de juiste materialen en denken mee met het budget wat je hebt.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
          {points.map((p, i) => (
            <div
              key={p.title}
              className={`text-center ${
                isVisible ? "opacity-100 animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: isVisible ? `${i * 0.12}s` : "0s" }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-accent/15 mb-5">
                <p.icon className="w-7 h-7 text-accent" strokeWidth={1.8} />
              </div>
              <h3 className="heading-md text-primary-foreground mb-3">{p.title}</h3>
              <p className="body-md text-primary-foreground/70">{p.text}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/contact"
            className="group inline-flex items-center justify-center gap-3 px-8 h-14 bg-accent text-accent-foreground text-sm font-bold tracking-[0.1em] uppercase hover:bg-accent/90 transition-all duration-300 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5"
          >
            Bespreek de mogelijkheden
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default VoorElkBudget;
