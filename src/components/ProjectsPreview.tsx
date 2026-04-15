import { Link } from "react-router-dom";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const projects = [
  { image: project1, title: "Badkamer renovatie", category: "Renovatie" },
  { image: project2, title: "Keuken uitbouw", category: "Verbouwing" },
  { image: project3, title: "Aanbouw woning", category: "Nieuwbouw" },
];

const ProjectsPreview = () => {
  return (
    <section className="section-padding bg-[linear-gradient(180deg,rgba(255,255,255,0.55)_0%,rgba(241,238,233,0.66)_100%)]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="eyebrow mb-4">
            Projecten
          </p>
          <h2 className="heading-lg text-foreground">Een greep uit ons recente werk</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.title} className="group overflow-hidden premium-card">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  width={800}
                  height={600}
                />
              </div>
              <div className="pt-4 px-5 pb-5">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-muted-foreground mb-2">
                  {project.category}
                </p>
                <h3 className="heading-md text-foreground">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/projecten"
            className="inline-flex items-center text-sm font-semibold text-foreground tracking-wide hover:text-accent transition-colors"
          >
            Alle projecten bekijken →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsPreview;
