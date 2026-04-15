import { Link } from "react-router-dom";
import project4 from "@/assets/project-4.jpg";

const AboutPreview = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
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
          <div>
            <p className="text-muted-foreground text-sm font-body font-medium tracking-widest uppercase mb-4">
              Over ons
            </p>
            <h2 className="heading-lg text-foreground mb-6">
              Vakmanschap uit Veghel
            </h2>
            <p className="body-lg text-muted-foreground mb-6">
              Dennis Visser is aannemer in hart en nieren. Met een afgeronde MBO opleiding bouwkunde en jaren ervaring, gaat hij elke uitdaging graag aan.
            </p>
            <p className="body-md text-muted-foreground mb-8">
              De afwisseling in de bouw vindt Dennis het allerleukste. Of het nu gaat om timmerwerk, een verbouwing, nieuwbouw of een aanbouw — alles is mogelijk. Wij denken graag met u mee.
            </p>
            <Link
              to="/over-ons"
              className="inline-flex items-center text-sm font-body font-medium text-foreground tracking-wide hover:text-accent transition-colors"
            >
              Meer over Dennis →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
