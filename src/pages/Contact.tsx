import { useState, type FormEvent } from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Contact = () => {
  const { toast } = useToast();
  const { ref, isVisible } = useScrollAnimation();
  const [formData, setFormData] = useState({
    naam: "",
    email: "",
    telefoon: "",
    bericht: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    toast({
      title: "Bericht verzonden",
      description: "Bedankt! We nemen zo snel mogelijk contact met u op.",
    });
    setFormData({ naam: "", email: "", telefoon: "", bericht: "" });
  };

  return (
    <main className="pt-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto" ref={ref}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className={isVisible ? "animate-fade-in-left" : "opacity-0"}>
              <p className="eyebrow mb-4">Contact</p>
              <h1 className="heading-xl text-foreground mb-6">
                Heb je een bouwvraag?
              </h1>
              <p className="body-lg text-muted-foreground mb-10">
                Heb je een bouwvraag en wil je dat wij iets kunnen betekenen? Schroom niet om te contacteren.
              </p>

              <div className="space-y-6">
                <a
                  href="tel:0611358303"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 bg-secondary/80 border border-border/70 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-body">Telefoon</p>
                    <p className="body-md text-foreground font-medium group-hover:text-accent transition-colors">
                      06 1135 8303
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:info@bouwservicedennis.nl"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 bg-secondary/80 border border-border/70 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-body">E-mail</p>
                    <p className="body-md text-foreground font-medium group-hover:text-accent transition-colors">
                      info@bouwservicedennis.nl
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-secondary/80 border border-border/70 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-body">Locatie</p>
                    <p className="body-md text-foreground font-medium">Litserstraat 80, Den Dungen</p>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`bg-background border border-border/70 p-8 md:p-10 ${
                isVisible ? "animate-fade-in-right" : "opacity-0"
              }`}
              style={{ animationDelay: "0.15s" }}
            >
              <h2 className="heading-md text-foreground mb-6">Stuur een bericht</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-sm font-body font-medium text-foreground mb-2 block">
                    Naam
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.naam}
                    onChange={(e) => setFormData({ ...formData, naam: e.target.value })}
                    className="w-full px-4 h-11 bg-secondary/40 border border-border text-foreground text-sm font-body focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="text-sm font-body font-medium text-foreground mb-2 block">
                    E-mail
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 h-11 bg-secondary/40 border border-border text-foreground text-sm font-body focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="text-sm font-body font-medium text-foreground mb-2 block">
                    Telefoon
                  </label>
                  <input
                    type="tel"
                    value={formData.telefoon}
                    onChange={(e) => setFormData({ ...formData, telefoon: e.target.value })}
                    className="w-full px-4 h-11 bg-secondary/40 border border-border text-foreground text-sm font-body focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="text-sm font-body font-medium text-foreground mb-2 block">
                    Bericht
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.bericht}
                    onChange={(e) => setFormData({ ...formData, bericht: e.target.value })}
                    className="w-full px-4 py-3 bg-secondary/40 border border-border text-foreground text-sm font-body focus:outline-none focus:ring-1 focus:ring-ring resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-8 h-12 bg-accent text-accent-foreground text-xs font-semibold tracking-[0.14em] uppercase hover:bg-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent/25"
                >
                  Verstuur bericht
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
