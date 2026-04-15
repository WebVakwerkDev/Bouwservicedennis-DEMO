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
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-muted-foreground text-sm font-body font-medium tracking-widest uppercase mb-4">
            Recent werk
          </p>
          <h2 className="heading-lg text-foreground">Gerealiseerde projecten</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.title} className="group overflow-hidden">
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
              <div className="pt-4">
                <p className="text-xs font-body font-medium tracking-widest uppercase text-muted-foreground mb-1">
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
            className="inline-flex items-center text-sm font-body font-medium text-foreground tracking-wide hover:text-accent transition-colors"
          >
            Alle projecten bekijken →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsPreview;
