import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const projects = [
  { image: project1, title: "Badkamer renovatie", category: "Badkamer" },
  { image: project2, title: "Keuken uitbouw", category: "Aanbouw" },
  { image: project3, title: "Aanbouw woning", category: "Nieuwbouw" },
];

const ProjectsPreview = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projecten" className="section-padding bg-[linear-gradient(180deg,rgba(255,255,255,0.55)_0%,rgba(241,238,233,0.66)_100%)]">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="eyebrow text-accent mb-4">Recent werk</p>
          <h2 className="heading-lg text-foreground mb-4">
            Zo mooi om te zien hoe een huis opknapt
          </h2>
          <p className="body-md text-muted-foreground">
            Een selectie uit ons werk in Den Dungen en omgeving.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`group overflow-hidden premium-card transition-all duration-500 hover:-translate-y-2 hover:shadow-xl ${
                isVisible ? "opacity-100 animate-scale-in" : "opacity-0"
              }`}
              style={{ animationDelay: isVisible ? `${i * 0.12}s` : "0s" }}
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  width={800}
                  height={600}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="pt-5 px-6 pb-6">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-accent mb-2">
                  {project.category}
                </p>
                <h3 className="heading-md text-foreground">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            to="/projecten"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground tracking-wide hover:text-accent transition-colors"
          >
            Alle projecten bekijken
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsPreview;
