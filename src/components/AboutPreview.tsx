import { Link } from "react-router-dom";
import project4 from "@/assets/project-4.jpg";

const AboutPreview = () => {
  return (
    <section className="section-padding bg-secondary/70">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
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
          <div>
            <p className="eyebrow mb-4">
              Over ons
            </p>
            <h2 className="heading-lg text-foreground mb-6">
              Persoonlijk bouwbedrijf uit Veghel
            </h2>
            <p className="body-lg text-muted-foreground mb-6">
              Bouwservice Dennis staat voor degelijk werk, duidelijke communicatie en afspraken die worden nagekomen.
            </p>
            <p className="body-md text-muted-foreground mb-8">
              Met jaren ervaring in verbouwing, renovatie en timmerwerk leveren wij maatwerk dat past bij uw woning, planning en budget.
            </p>
            <Link
              to="/over-ons"
              className="inline-flex items-center text-sm font-semibold text-foreground tracking-wide hover:text-accent transition-colors"
            >
              Meer over ons →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
